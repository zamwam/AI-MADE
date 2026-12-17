"""
Nexus Notepad
A feature-rich Tkinter text editor with optional password authentication.

Python 3.10+
Tkinter is included with most Python installations.

Run:
    python nexus_notepad.py

Authentication is OFF by default. Enable it from Settings > Security.
Settings are stored in ~/.nexus_notepad/settings.json.
"""

from __future__ import annotations

import hashlib
import json
import os
import secrets
import tkinter as tk
from tkinter import filedialog, messagebox, simpledialog, ttk, font
from pathlib import Path
from typing import Optional

APP_NAME = "Nexus Notepad"
APP_VERSION = "2.0.0"
CONFIG_DIR = Path.home() / ".nexus_notepad"
CONFIG_FILE = CONFIG_DIR / "settings.json"
AUTOSAVE_DIR = CONFIG_DIR / "recovery"


DEFAULTS = {
    "theme": "dark",
    "font_family": "Consolas",
    "font_size": 11,
    "tab_width": 4,
    "word_wrap": True,
    "line_numbers": True,
    "autosave": True,
    "autosave_interval": 60,
    "show_statusbar": True,
    "auth_enabled": False,
    "auth_salt": "",
    "auth_hash": "",
}


def load_settings() -> dict:
    CONFIG_DIR.mkdir(parents=True, exist_ok=True)
    settings = DEFAULTS.copy()
    try:
        if CONFIG_FILE.exists():
            stored = json.loads(CONFIG_FILE.read_text(encoding="utf-8"))
            if isinstance(stored, dict):
                settings.update({k: v for k, v in stored.items() if k in DEFAULTS})
    except (OSError, json.JSONDecodeError):
        pass
    return settings


def save_settings(settings: dict) -> None:
    CONFIG_DIR.mkdir(parents=True, exist_ok=True)
    temp = CONFIG_FILE.with_suffix(".tmp")
    temp.write_text(json.dumps(settings, indent=2), encoding="utf-8")
    os.replace(temp, CONFIG_FILE)


def password_digest(password: str, salt_hex: str) -> str:
    return hashlib.pbkdf2_hmac(
        "sha256", password.encode("utf-8"), bytes.fromhex(salt_hex), 310_000
    ).hex()


def verify_password(password: str, settings: dict) -> bool:
    try:
        candidate = password_digest(password, settings["auth_salt"])
        return secrets.compare_digest(candidate, settings["auth_hash"])
    except (KeyError, ValueError):
        return False


class Document:
    def __init__(self, text: str = "", path: Optional[str] = None):
        self.text = text
        self.path = path
        self.modified = False
        self.recovery_file: Optional[Path] = None

    @property
    def display_name(self) -> str:
        return Path(self.path).name if self.path else "Untitled"


class NexusNotepad:
    def __init__(self, root: tk.Tk):
        self.root = root
        self.settings = load_settings()
        self.documents: dict[str, Document] = {}
        self._autosave_job = None
        self._closing = False
        self._build_styles()
        self._build_menu()
        self._build_toolbar()
        self._build_editor_area()
        self._build_statusbar()
        self._bind_shortcuts()
        self.new_tab()
        self.apply_preferences()
        self.root.protocol("WM_DELETE_WINDOW", self.exit_app)
        self.root.minsize(760, 500)
        self.root.geometry("1100x720")
        self.root.title(APP_NAME)
        self._schedule_autosave()

        if self.settings.get("auth_enabled"):
            self.root.after(120, self._startup_auth)

    # ---------- UI ----------
    def _build_styles(self):
        self.style = ttk.Style()
        try:
            self.style.theme_use("clam")
        except tk.TclError:
            pass
        self.colors = {}

    def _palette(self):
        if self.settings.get("theme") == "light":
            return {
                "bg": "#f3f5f8", "panel": "#e8ecf2", "editor": "#ffffff",
                "fg": "#202733", "muted": "#657184", "accent": "#3267d6",
                "select": "#c9dcff", "border": "#cbd2dc",
            }
        return {
            "bg": "#171b24", "panel": "#202633", "editor": "#111720",
            "fg": "#e6eaf0", "muted": "#9aa6b7", "accent": "#6c9cff",
            "select": "#29446e", "border": "#303b4c",
        }

    def _build_menu(self):
        self.menu = tk.Menu(self.root)
        file_menu = tk.Menu(self.menu, tearoff=False)
        file_menu.add_command(label="New tab", accelerator="Ctrl+N", command=self.new_tab)
        file_menu.add_command(label="Open…", accelerator="Ctrl+O", command=self.open_file)
        file_menu.add_command(label="Save", accelerator="Ctrl+S", command=self.save_file)
        file_menu.add_command(label="Save as…", accelerator="Ctrl+Shift+S", command=self.save_as)
        file_menu.add_separator()
        file_menu.add_command(label="Close tab", accelerator="Ctrl+W", command=self.close_tab)
        file_menu.add_command(label="Exit", command=self.exit_app)
        self.menu.add_cascade(label="File", menu=file_menu)

        edit_menu = tk.Menu(self.menu, tearoff=False)
        edit_menu.add_command(label="Undo", accelerator="Ctrl+Z", command=lambda: self._text_event("<<Undo>>"))
        edit_menu.add_command(label="Redo", accelerator="Ctrl+Y", command=lambda: self._text_event("<<Redo>>"))
        edit_menu.add_separator()
        edit_menu.add_command(label="Cut", accelerator="Ctrl+X", command=lambda: self._text_event("<<Cut>>"))
        edit_menu.add_command(label="Copy", accelerator="Ctrl+C", command=lambda: self._text_event("<<Copy>>"))
        edit_menu.add_command(label="Paste", accelerator="Ctrl+V", command=lambda: self._text_event("<<Paste>>"))
        edit_menu.add_command(label="Select all", accelerator="Ctrl+A", command=self.select_all)
        edit_menu.add_separator()
        edit_menu.add_command(label="Find / Replace", accelerator="Ctrl+F", command=self.find_replace)
        edit_menu.add_command(label="Go to line…", accelerator="Ctrl+G", command=self.goto_line)
        self.menu.add_cascade(label="Edit", menu=edit_menu)

        view_menu = tk.Menu(self.menu, tearoff=False)
        self.word_wrap_var = tk.BooleanVar(value=self.settings.get("word_wrap", True))
        self.line_numbers_var = tk.BooleanVar(value=self.settings.get("line_numbers", True))
        self.status_var = tk.BooleanVar(value=self.settings.get("show_statusbar", True))
        view_menu.add_checkbutton(label="Word wrap", variable=self.word_wrap_var, command=self.toggle_wrap)
        view_menu.add_checkbutton(label="Line numbers", variable=self.line_numbers_var, command=self.toggle_line_numbers)
        view_menu.add_checkbutton(label="Status bar", variable=self.status_var, command=self.toggle_statusbar)
        view_menu.add_separator()
        view_menu.add_command(label="Toggle light / dark theme", command=self.toggle_theme)
        self.menu.add_cascade(label="View", menu=view_menu)

        settings_menu = tk.Menu(self.menu, tearoff=False)
        settings_menu.add_command(label="Preferences…", command=self.preferences_dialog)
        settings_menu.add_command(label="Security…", command=self.security_dialog)
        self.menu.add_cascade(label="Settings", menu=settings_menu)

        help_menu = tk.Menu(self.menu, tearoff=False)
        help_menu.add_command(label="Keyboard shortcuts", command=self.show_shortcuts)
        help_menu.add_command(label="About", command=lambda: messagebox.showinfo(
            "About", f"{APP_NAME} {APP_VERSION}\nA local-first text editor built with Python and Tkinter."
        ))
        self.menu.add_cascade(label="Help", menu=help_menu)
        self.root.config(menu=self.menu)

    def _build_toolbar(self):
        self.toolbar = ttk.Frame(self.root, padding=(8, 6))
        self.toolbar.pack(side="top", fill="x")
        actions = [
            ("＋ New", self.new_tab), ("Open", self.open_file),
            ("Save", self.save_file), ("Find", self.find_replace),
        ]
        for label, command in actions:
            ttk.Button(self.toolbar, text=label, command=command).pack(side="left", padx=(0, 6))
        ttk.Separator(self.root, orient="horizontal").pack(fill="x")

    def _build_editor_area(self):
        self.main = ttk.Frame(self.root)
        self.main.pack(fill="both", expand=True)
        self.notebook = ttk.Notebook(self.main)
        self.notebook.pack(fill="both", expand=True, padx=8, pady=(8, 4))
        self.notebook.bind("<<NotebookTabChanged>>", self._update_status)

    def _build_statusbar(self):
        self.statusbar = ttk.Frame(self.root, padding=(10, 5))
        self.statusbar.pack(side="bottom", fill="x")
        self.status_left = ttk.Label(self.statusbar, text="Ready")
        self.status_left.pack(side="left")
        self.status_right = ttk.Label(self.statusbar, text="")
        self.status_right.pack(side="right")

    def _bind_shortcuts(self):
        bindings = {
            "<Control-n>": lambda e: self.new_tab(),
            "<Control-o>": lambda e: self.open_file(),
            "<Control-s>": lambda e: self.save_file(),
            "<Control-Shift-S>": lambda e: self.save_as(),
            "<Control-w>": lambda e: self.close_tab(),
            "<Control-f>": lambda e: self.find_replace(),
            "<Control-g>": lambda e: self.goto_line(),
            "<Control-a>": lambda e: self.select_all(),
        }
        for sequence, callback in bindings.items():
            self.root.bind_all(sequence, callback)

    # ---------- Document handling ----------
    def _make_editor(self, content=""):
        frame = ttk.Frame(self.notebook)
        frame.rowconfigure(0, weight=1)
        frame.columnconfigure(1, weight=1)

        line_canvas = tk.Canvas(frame, width=48, highlightthickness=0, bd=0)
        text = tk.Text(
            frame, wrap="word" if self.settings.get("word_wrap", True) else "none",
            undo=True, maxundo=-1, autoseparators=True, padx=12, pady=12,
            relief="flat", borderwidth=0, insertwidth=2,
            font=(self.settings.get("font_family", "Consolas"),
                  self.settings.get("font_size", 11)),
            tabs=(self.settings.get("tab_width", 4) * 8,),
        )
        yscroll = ttk.Scrollbar(frame, orient="vertical")
        xscroll = ttk.Scrollbar(frame, orient="horizontal", command=text.xview)
        text.configure(yscrollcommand=lambda first, last: self._scroll_update(
            text, line_canvas, yscroll, first, last
        ), xscrollcommand=xscroll.set)
        yscroll.configure(command=text.yview)
        text.grid(row=0, column=1, sticky="nsew")
        yscroll.grid(row=0, column=2, sticky="ns")
        xscroll.grid(row=1, column=1, sticky="ew")
        line_canvas.grid(row=0, column=0, sticky="ns")
        if content:
            text.insert("1.0", content)
        text.edit_modified(False)
        text.bind("<<Modified>>", lambda e, w=text: self._on_modified(w))
        text.bind("<KeyRelease>", lambda e, w=text, c=line_canvas: self._redraw_numbers(w, c))
        text.bind("<MouseWheel>", lambda e, w=text, c=line_canvas: self.root.after_idle(
            lambda: self._redraw_numbers(w, c)
        ))
        text.bind("<Configure>", lambda e, w=text, c=line_canvas: self._redraw_numbers(w, c))
        self._configure_editor(text, line_canvas)
        return frame, text, line_canvas

    def _scroll_update(self, text, canvas, scrollbar, first, last):
        scrollbar.set(first, last)
        self._redraw_numbers(text, canvas)

    def _configure_editor(self, text, canvas):
        c = self._palette()
        text.configure(
            background=c["editor"], foreground=c["fg"],
            insertbackground=c["fg"], selectbackground=c["select"],
            selectforeground=c["fg"], highlightthickness=0,
        )
        canvas.configure(background=c["panel"])
        self._redraw_numbers(text, canvas)

    def _redraw_numbers(self, text, canvas):
        if not text.winfo_exists():
            return
        canvas.delete("all")
        if not self.settings.get("line_numbers", True):
            canvas.configure(width=0)
            return
        canvas.configure(width=48)
        c = self._palette()
        canvas.configure(background=c["panel"])
        try:
            index = text.index("@0,0")
            while True:
                info = text.dlineinfo(index)
                if info is None:
                    break
                y = info[1]
                line = index.split(".")[0]
                canvas.create_text(40, y, anchor="ne", text=line,
                                   fill=c["muted"], font=("Consolas", 9))
                index = text.index(f"{index}+1line")
                if int(index.split(".")[0]) > int(text.index("end-1c").split(".")[0]) + 1:
                    break
        except tk.TclError:
            pass

    def new_tab(self, content="", path=None):
        frame, text, canvas = self._make_editor(content)
        doc = Document(content, path)
        key = str(id(frame))
        self.documents[key] = doc
        self.notebook.add(frame, text=doc.display_name)
        self.notebook.select(frame)
        self._attach_widget_data(frame, text, canvas, key)
        text.focus_set()
        self._update_status()
        return text

    def _attach_widget_data(self, frame, text, canvas, key):
        frame.text_widget = text
        frame.line_canvas = canvas
        frame.doc_key = key

    def current_frame(self):
        selected = self.notebook.select()
        return self.root.nametowidget(selected) if selected else None

    def current_text(self):
        frame = self.current_frame()
        return getattr(frame, "text_widget", None) if frame else None

    def current_doc(self):
        frame = self.current_frame()
        return self.documents.get(frame.doc_key) if frame and hasattr(frame, "doc_key") else None

    def _on_modified(self, text):
        if text.edit_modified():
            frame = self.current_frame()
            if frame and getattr(frame, "text_widget", None) is text:
                doc = self.current_doc()
                if doc:
                    doc.modified = True
                    self._refresh_tab_title(frame, doc)
            text.edit_modified(False)
        self._update_status()

    def _refresh_tab_title(self, frame, doc):
        title = doc.display_name + (" •" if doc.modified else "")
        try:
            self.notebook.tab(frame, text=title)
        except tk.TclError:
            pass

    def _confirm_discard(self, doc):
        if not doc or not doc.modified:
            return True
        answer = messagebox.askyesnocancel(
            "Unsaved changes", f"Save changes to {doc.display_name}?"
        )
        if answer is None:
            return False
        if answer:
            return self.save_file()
        return True

    def open_file(self):
        path = filedialog.askopenfilename(
            title="Open file",
            filetypes=[("Text files", "*.txt"), ("Python files", "*.py"),
                       ("Markdown files", "*.md"), ("All files", "*.*")]
        )
        if not path:
            return
        try:
            with open(path, "r", encoding="utf-8-sig", errors="replace", newline="") as f:
                content = f.read()
            self.new_tab(content, path)
        except OSError as exc:
            messagebox.showerror("Open failed", str(exc))

    def save_file(self):
        doc, text = self.current_doc(), self.current_text()
        if not doc or not text:
            return False
        if not doc.path:
            return self.save_as()
        return self._write_document(doc, text, doc.path)

    def save_as(self):
        doc, text = self.current_doc(), self.current_text()
        if not doc or not text:
            return False
        path = filedialog.asksaveasfilename(
            title="Save file", defaultextension=".txt",
            filetypes=[("Text files", "*.txt"), ("Python files", "*.py"),
                       ("Markdown files", "*.md"), ("All files", "*.*")]
        )
        if not path:
            return False
        return self._write_document(doc, text, path)

    def _write_document(self, doc, text, path):
        try:
            content = text.get("1.0", "end-1c")
            target = Path(path)
            target.parent.mkdir(parents=True, exist_ok=True)
            temp = target.with_name(target.name + ".nexus-tmp")
            with open(temp, "w", encoding="utf-8", newline="") as f:
                f.write(content)
                f.flush()
                os.fsync(f.fileno())
            os.replace(temp, target)
            doc.path = str(target)
            doc.modified = False
            text.edit_modified(False)
            frame = self.current_frame()
            self._refresh_tab_title(frame, doc)
            self.root.title(f"{doc.display_name} - {APP_NAME}")
            self.status_left.config(text=f"Saved {target}")
            return True
        except OSError as exc:
            messagebox.showerror("Save failed", str(exc))
            return False

    def close_tab(self):
        frame = self.current_frame()
        if not frame:
            return
        doc = self.current_doc()
        if not self._confirm_discard(doc):
            return
        key = getattr(frame, "doc_key", None)
        if key:
            self.documents.pop(key, None)
        self.notebook.forget(frame)
        frame.destroy()
        if not self.notebook.tabs():
            self.new_tab()
        self._update_status()

    def exit_app(self):
        for tab_id in list(self.notebook.tabs()):
            frame = self.root.nametowidget(tab_id)
            doc = self.documents.get(getattr(frame, "doc_key", ""))
            self.notebook.select(frame)
            if not self._confirm_discard(doc):
                return
        self._closing = True
        if self._autosave_job:
            self.root.after_cancel(self._autosave_job)
        self.root.destroy()

    # ---------- Editing ----------
    def _text_event(self, event):
        text = self.current_text()
        if text:
            text.event_generate(event)

    def select_all(self):
        text = self.current_text()
        if text:
            text.tag_add("sel", "1.0", "end-1c")
            text.mark_set("insert", "1.0")
            text.see("insert")
        return "break"

    def find_replace(self):
        text = self.current_text()
        if not text:
            return
        win = tk.Toplevel(self.root)
        win.title("Find and replace")
        win.transient(self.root)
        win.resizable(False, False)
        win.grab_set()
        box = ttk.Frame(win, padding=12)
        box.pack(fill="both", expand=True)
        ttk.Label(box, text="Find").grid(row=0, column=0, sticky="w", pady=4)
        find_var = tk.StringVar()
        find_entry = ttk.Entry(box, textvariable=find_var, width=34)
        find_entry.grid(row=0, column=1, columnspan=2, sticky="ew", pady=4)
        ttk.Label(box, text="Replace with").grid(row=1, column=0, sticky="w", pady=4)
        replace_var = tk.StringVar()
        ttk.Entry(box, textvariable=replace_var, width=34).grid(
            row=1, column=1, columnspan=2, sticky="ew", pady=4
        )
        match_case = tk.BooleanVar(value=False)
        ttk.Checkbutton(box, text="Match case", variable=match_case).grid(
            row=2, column=1, sticky="w", pady=4
        )
        text.tag_configure("find_match", background="#e5b94b", foreground="#111111")

        def find_next():
            needle = find_var.get()
            if not needle:
                return
            text.tag_remove("find_match", "1.0", "end")
            start = text.index("insert")
            pos = text.search(needle, start, stopindex="end",
                              nocase=not match_case.get())
            if not pos:
                pos = text.search(needle, "1.0", stopindex=start,
                                  nocase=not match_case.get())
            if pos:
                end = f"{pos}+{len(needle)}c"
                text.tag_add("find_match", pos, end)
                text.mark_set("insert", end)
                text.see(pos)
                text.focus_set()
            else:
                messagebox.showinfo("Find", "No more matches were found.", parent=win)

        def replace_one():
            needle = find_var.get()
            if not needle:
                return
            selected = text.tag_ranges("sel")
            if selected and text.get(*selected) == needle:
                text.delete(*selected)
                text.insert("insert", replace_var.get())
            find_next()

        def replace_all():
            needle = find_var.get()
            if not needle:
                return
            content = text.get("1.0", "end-1c")
            if match_case.get():
                updated = content.replace(needle, replace_var.get())
            else:
                import re
                updated = re.sub(re.escape(needle), lambda _: replace_var.get(),
                                 content, flags=re.IGNORECASE)
            count = content.count(needle) if match_case.get() else len(
                re.findall(re.escape(needle), content, flags=re.IGNORECASE)
            )
            text.delete("1.0", "end")
            text.insert("1.0", updated)
            messagebox.showinfo("Replace all", f"Replaced {count} occurrence(s).", parent=win)

        ttk.Button(box, text="Find next", command=find_next).grid(row=3, column=0, pady=(10, 0))
        ttk.Button(box, text="Replace", command=replace_one).grid(row=3, column=1, pady=(10, 0))
        ttk.Button(box, text="Replace all", command=replace_all).grid(row=3, column=2, pady=(10, 0))
        find_entry.focus_set()
        find_entry.bind("<Return>", lambda e: find_next())

    def goto_line(self):
        text = self.current_text()
        if not text:
            return
        line = simpledialog.askinteger("Go to line", "Line number:", minvalue=1, parent=self.root)
        if line:
            text.mark_set("insert", f"{line}.0")
            text.see("insert")
            text.focus_set()

    # ---------- Preferences ----------
    def apply_preferences(self):
        c = self._palette()
        self.root.configure(background=c["bg"])
        self.style.configure(".", background=c["bg"], foreground=c["fg"], fieldbackground=c["editor"])
        self.style.configure("TFrame", background=c["bg"])
        self.style.configure("TLabel", background=c["bg"], foreground=c["fg"])
        self.style.configure("TButton", padding=(9, 5))
        self.style.configure("TNotebook", background=c["bg"], borderwidth=0)
        self.style.configure("TNotebook.Tab", padding=(12, 7), background=c["panel"], foreground=c["fg"])
        self.style.map("TNotebook.Tab", background=[("selected", c["accent"])],
                       foreground=[("selected", "#ffffff")])
        self.style.configure("TCheckbutton", background=c["bg"], foreground=c["fg"])
        self.style.configure("TEntry", fieldbackground=c["editor"], foreground=c["fg"])
        for tab_id in self.notebook.tabs():
            frame = self.root.nametowidget(tab_id)
            text = getattr(frame, "text_widget", None)
            canvas = getattr(frame, "line_canvas", None)
            if text and canvas:
                text.configure(
                    font=(self.settings["font_family"], self.settings["font_size"]),
                    wrap="word" if self.settings["word_wrap"] else "none",
                    tabs=(self.settings["tab_width"] * 8,),
                )
                self._configure_editor(text, canvas)
        if self.settings.get("show_statusbar", True):
            self.statusbar.pack(side="bottom", fill="x")
        else:
            self.statusbar.pack_forget()

    def toggle_theme(self):
        self.settings["theme"] = "light" if self.settings.get("theme") == "dark" else "dark"
        save_settings(self.settings)
        self.apply_preferences()

    def toggle_wrap(self):
        self.settings["word_wrap"] = self.word_wrap_var.get()
        save_settings(self.settings)
        self.apply_preferences()

    def toggle_line_numbers(self):
        self.settings["line_numbers"] = self.line_numbers_var.get()
        save_settings(self.settings)
        self.apply_preferences()

    def toggle_statusbar(self):
        self.settings["show_statusbar"] = self.status_var.get()
        save_settings(self.settings)
        self.apply_preferences()

    def preferences_dialog(self):
        win = tk.Toplevel(self.root)
        win.title("Preferences")
        win.transient(self.root)
        win.resizable(False, False)
        box = ttk.Frame(win, padding=16)
        box.pack(fill="both", expand=True)
        family = tk.StringVar(value=self.settings["font_family"])
        size = tk.IntVar(value=self.settings["font_size"])
        tab_width = tk.IntVar(value=self.settings["tab_width"])
        autosave = tk.BooleanVar(value=self.settings["autosave"])
        interval = tk.IntVar(value=self.settings["autosave_interval"])
        ttk.Label(box, text="Font family").grid(row=0, column=0, sticky="w", pady=5)
        families = sorted(set(font.families(self.root)))
        ttk.Combobox(box, textvariable=family, values=families, width=24).grid(row=0, column=1, pady=5)
        ttk.Label(box, text="Font size").grid(row=1, column=0, sticky="w", pady=5)
        ttk.Spinbox(box, from_=8, to=36, textvariable=size, width=8).grid(row=1, column=1, sticky="w")
        ttk.Label(box, text="Tab width").grid(row=2, column=0, sticky="w", pady=5)
        ttk.Spinbox(box, from_=2, to=8, textvariable=tab_width, width=8).grid(row=2, column=1, sticky="w")
        ttk.Checkbutton(box, text="Enable recovery autosave", variable=autosave).grid(
            row=3, column=0, columnspan=2, sticky="w", pady=6
        )
        ttk.Label(box, text="Autosave interval (seconds)").grid(row=4, column=0, sticky="w", pady=5)
        ttk.Spinbox(box, from_=15, to=600, increment=15, textvariable=interval, width=8).grid(
            row=4, column=1, sticky="w"
        )

        def apply():
            try:
                new_size, new_tab, new_interval = int(size.get()), int(tab_width.get()), int(interval.get())
                if not 8 <= new_size <= 36 or not 2 <= new_tab <= 8 or not 15 <= new_interval <= 600:
                    raise ValueError
                self.settings.update({
                    "font_family": family.get(), "font_size": new_size,
                    "tab_width": new_tab, "autosave": autosave.get(),
                    "autosave_interval": new_interval,
                })
                save_settings(self.settings)
                self.apply_preferences()
                self._schedule_autosave()
                win.destroy()
            except (ValueError, tk.TclError):
                messagebox.showerror("Invalid settings", "Check the font size, tab width, and autosave interval.", parent=win)

        ttk.Button(box, text="Apply", command=apply).grid(row=5, column=1, sticky="e", pady=(12, 0))
        ttk.Button(box, text="Cancel", command=win.destroy).grid(row=5, column=0, sticky="w", pady=(12, 0))

    # ---------- Optional authentication ----------
    def _startup_auth(self):
        if not self.settings.get("auth_enabled") or self._closing:
            return
        self.root.withdraw()
        dialog = tk.Toplevel(self.root)
        dialog.title("Unlock Nexus Notepad")
        dialog.resizable(False, False)
        dialog.protocol("WM_DELETE_WINDOW", self.exit_app)
        frame = ttk.Frame(dialog, padding=20)
        frame.pack(fill="both", expand=True)
        ttk.Label(frame, text="Nexus Notepad is locked", font=("TkDefaultFont", 13, "bold")).pack(pady=(0, 10))
        ttk.Label(frame, text="Enter your password to continue.").pack(pady=(0, 8))
        entry = ttk.Entry(frame, show="•", width=30)
        entry.pack(pady=5)
        error = ttk.Label(frame, text="", foreground="#d9534f")
        error.pack()

        def unlock(event=None):
            if verify_password(entry.get(), self.settings):
                dialog.destroy()
                self.root.deiconify()
                self.root.lift()
            else:
                error.config(text="Incorrect password.")
                entry.delete(0, "end")
                entry.focus_set()

        ttk.Button(frame, text="Unlock", command=unlock).pack(pady=(8, 0))
        entry.bind("<Return>", unlock)
        entry.focus_set()
        dialog.transient(self.root)
        dialog.grab_set()
        dialog.update_idletasks()
        x = (dialog.winfo_screenwidth() - dialog.winfo_width()) // 2
        y = (dialog.winfo_screenheight() - dialog.winfo_height()) // 2
        dialog.geometry(f"+{x}+{y}")

    def security_dialog(self):
        enabled = bool(self.settings.get("auth_enabled"))
        if enabled:
            if not self._password_prompt("Confirm your current password"):
                return
            action = messagebox.askyesnocancel(
                "Optional authentication",
                "Authentication is currently enabled.\n\n"
                "Yes: Disable authentication\nNo: Change password\nCancel: Keep current settings",
                parent=self.root,
            )
            if action is None:
                return
            if action is True:
                self.settings.update({"auth_enabled": False, "auth_salt": "", "auth_hash": ""})
                save_settings(self.settings)
                messagebox.showinfo("Security", "Authentication has been disabled.")
                return
            self._set_new_password()
        else:
            if messagebox.askyesno(
                "Enable authentication",
                "Authentication is OFF by default.\n\nEnable a password prompt whenever Nexus Notepad starts?",
                parent=self.root,
            ):
                self._set_new_password()

    def _password_prompt(self, title):
        password = simpledialog.askstring(title, "Current password:", show="•", parent=self.root)
        return password is not None and verify_password(password, self.settings)

    def _set_new_password(self):
        first = simpledialog.askstring("Set password", "New password (minimum 8 characters):",
                                       show="•", parent=self.root)
        if first is None:
            return
        if len(first) < 8:
            messagebox.showerror("Weak password", "Use at least 8 characters.", parent=self.root)
            return
        second = simpledialog.askstring("Confirm password", "Enter the password again:",
                                        show="•", parent=self.root)
        if second != first:
            messagebox.showerror("Password mismatch", "The passwords did not match.", parent=self.root)
            return
        salt = secrets.token_hex(16)
        self.settings.update({
            "auth_enabled": True,
            "auth_salt": salt,
            "auth_hash": password_digest(first, salt),
        })
        save_settings(self.settings)
        messagebox.showinfo("Security", "Authentication is enabled. You will be asked for this password at startup.")

    # ---------- Recovery and status ----------
    def _schedule_autosave(self):
        if self._autosave_job:
            try:
                self.root.after_cancel(self._autosave_job)
            except tk.TclError:
                pass
        if self.settings.get("autosave") and not self._closing:
            delay = max(15, int(self.settings.get("autosave_interval", 60))) * 1000
            self._autosave_job = self.root.after(delay, self._autosave)

    def _autosave(self):
        try:
            AUTOSAVE_DIR.mkdir(parents=True, exist_ok=True)
            for tab_id in self.notebook.tabs():
                frame = self.root.nametowidget(tab_id)
                doc = self.documents.get(getattr(frame, "doc_key", ""))
                text = getattr(frame, "text_widget", None)
                if doc and text and doc.modified:
                    recovery = AUTOSAVE_DIR / f"{frame.doc_key}.recovery"
                    recovery.write_text(text.get("1.0", "end-1c"), encoding="utf-8")
                    doc.recovery_file = recovery
            self.status_left.config(text="Recovery autosave complete")
        except OSError:
            self.status_left.config(text="Recovery autosave failed")
        self._schedule_autosave()

    def _update_status(self, event=None):
        text = self.current_text()
        doc = self.current_doc()
        if not text:
            return
        try:
            line, col = text.index("insert").split(".")
            content = text.get("1.0", "end-1c")
            words = len(content.split())
            chars = len(content)
            self.status_right.config(text=f"Ln {line}, Col {int(col)+1}   |   {words} words   |   {chars} chars")
            if doc:
                self.status_left.config(text=doc.path or "Unsaved document")
                self._refresh_tab_title(self.current_frame(), doc)
        except tk.TclError:
            pass

    def show_shortcuts(self):
        messagebox.showinfo(
            "Keyboard shortcuts",
            "Ctrl+N  New tab\nCtrl+O  Open\nCtrl+S  Save\nCtrl+Shift+S  Save as\n"
            "Ctrl+W  Close tab\nCtrl+F  Find / Replace\nCtrl+G  Go to line\n"
            "Ctrl+A  Select all\nCtrl+Z  Undo\nCtrl+Y  Redo\n"
        )


def main():
    root = tk.Tk()
    app = NexusNotepad(root)
    root.mainloop()


if __name__ == "__main__":
    main()
