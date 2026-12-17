


















import json
import os
import re
import tkinter as tk
from tkinter import ttk, messagebox, colorchooser
from pathlib import Path


# ============================================================
# MAILBOX 2.1 CONFIGURATION
# ============================================================

APP_NAME = "MAILBOX"

APP_DIR = Path(os.getenv("APPDATA", str(Path.home()))) / "Mailbox"
DATA_FILE = APP_DIR / "templates.json"
SETTINGS_FILE = APP_DIR / "settings.json"

DEFAULT_SETTINGS = {
    "theme": "Dark",
    "accent": "#819CF7",
    "signature": "",
    "include_signature": False,
    "copy_subject": True
}

DEFAULT_TEMPLATES = [
    {
        "name": "Cancellation Documents Received",
        "category": "Policy",
        "subject": "Cancellation Documentation Received",
        "body": (
            "Hello {{CUSTOMER_NAME}},\n\n"
            "We have received the cancellation documentation provided. "
            "No further information or action is needed from you at this time.\n\n"
            "We appreciate the opportunity to have served your insurance needs. "
            "Thank you for choosing A-Affordable Insurance Agency.\n\n"
            "Best Regards,\n"
            "Ryan Cleggett\n"
            "A-Affordable Insurance Agency\n"
            "(508) 799-3900 Ext. 61990"
        )
    },
    {
        "name": "Updated License Request",
        "category": "Documents",
        "subject": "Updated License Copy Requested",
        "body": (
            "Hello {{CUSTOMER_NAME}},\n\n"
            "Our records indicate that the license currently on file has expired.\n\n"
            "Please provide an updated copy of your valid license as soon as possible.\n\n"
            "Thank you,\nRyan Cleggett"
        )
    },
    {
        "name": "Payment Reminder",
        "category": "Billing",
        "subject": "Payment Reminder",
        "body": (
            "Hello {{CUSTOMER_NAME}},\n\n"
            "This is a reminder regarding your outstanding insurance payment "
            "of {{BALANCE}}.\n\n"
            "Your payment is due on {{DUE_DATE}}.\n\n"
            "Thank you,\nRyan Cleggett"
        )
    },
    {
        "name": "Missing Documentation",
        "category": "Documents",
        "subject": "Additional Documentation Required",
        "body": (
            "Hello {{CUSTOMER_NAME}},\n\n"
            "Additional documentation is required for your insurance file.\n\n"
            "Please provide the following: {{DOCUMENTS_NEEDED}}\n\n"
            "Thank you,\nRyan Cleggett"
        )
    },
    {
        "name": "General Follow-Up",
        "category": "General",
        "subject": "Following Up",
        "body": (
            "Hello {{CUSTOMER_NAME}},\n\n"
            "I wanted to follow up regarding our previous conversation.\n\n"
            "When you have a moment, please review and get back to us.\n\n"
            "Thank you,\nRyan Cleggett"
        )
    }
]

THEMES = {
    "Dark": {
        "bg": "#151820",
        "panel": "#1D222D",
        "surface": "#272E3B",
        "input": "#171C25",
        "text": "#EDF0F7",
        "muted": "#929CAF",
        "border": "#303847",
        "danger": "#E78B8B",
        "success": "#70CBA0"
    },
    "Light": {
        "bg": "#F2F4F8",
        "panel": "#FFFFFF",
        "surface": "#E9EDF4",
        "input": "#F5F6FA",
        "text": "#252C39",
        "muted": "#788398",
        "border": "#E0E4EC",
        "danger": "#D85D5D",
        "success": "#26976A"
    }
}


# ============================================================
# STORAGE
# ============================================================

def save_json(path, data):
    APP_DIR.mkdir(parents=True, exist_ok=True)

    temporary = path.with_suffix(".tmp")

    with open(temporary, "w", encoding="utf-8") as file:
        json.dump(data, file, indent=4, ensure_ascii=False)

    os.replace(temporary, path)


def load_json(path, fallback):
    try:
        with open(path, "r", encoding="utf-8") as file:
            return json.load(file)
    except (OSError, ValueError, json.JSONDecodeError):
        return fallback.copy()


def initialize_storage():
    APP_DIR.mkdir(parents=True, exist_ok=True)

    if not DATA_FILE.exists():
        save_json(DATA_FILE, DEFAULT_TEMPLATES)

    if not SETTINGS_FILE.exists():
        save_json(SETTINGS_FILE, DEFAULT_SETTINGS)


# ============================================================
# REUSABLE CONTROLS
# ============================================================

def make_button(parent, text, command, colors, primary=False, danger=False):
    if primary:
        bg = colors["accent"]
        fg = "#FFFFFF"
    elif danger:
        bg = colors["surface"]
        fg = colors["danger"]
    else:
        bg = colors["surface"]
        fg = colors["text"]

    return tk.Button(
        parent,
        text=text,
        command=command,
        bg=bg,
        fg=fg,
        activebackground=colors["accent"],
        activeforeground="#FFFFFF",
        relief="flat",
        bd=0,
        padx=13,
        pady=9,
        font=("Segoe UI", 9, "bold"),
        cursor="hand2",
        takefocus=True
    )


def make_entry(parent, variable, colors):
    return tk.Entry(
        parent,
        textvariable=variable,
        bg=colors["input"],
        fg=colors["text"],
        insertbackground=colors["text"],
        relief="flat",
        bd=0,
        font=("Segoe UI", 10),
        highlightthickness=1,
        highlightbackground=colors["border"],
        highlightcolor=colors["accent"]
    )


# ============================================================
# TEMPLATE EDITOR
# ============================================================

class TemplateEditor(tk.Toplevel):

    def __init__(self, parent, colors, template=None):

        super().__init__(parent)

        self.result = None
        self.colors = colors
        self.original = template or {}

        self.title("Template Editor")
        self.geometry("650x680")
        self.minsize(500, 500)
        self.configure(bg=colors["bg"])

        self.transient(parent)

        self.name_var = tk.StringVar(
            value=self.original.get("name", "")
        )

        self.category_var = tk.StringVar(
            value=self.original.get("category", "General")
        )

        self.subject_var = tk.StringVar(
            value=self.original.get("subject", "")
        )

        self.build()

        self.grab_set()
        self.focus_force()

        self.after(100, lambda: self.name_entry.focus_set())

    def build(self):

        c = self.colors

        outer = tk.Frame(
            self,
            bg=c["bg"],
            padx=24,
            pady=20
        )
        outer.pack(fill="both", expand=True)

        tk.Label(
            outer,
            text="Template editor",
            bg=c["bg"],
            fg=c["text"],
            font=("Segoe UI", 19, "bold")
        ).pack(anchor="w")

        tk.Label(
            outer,
            text="Create or modify your email template.",
            bg=c["bg"],
            fg=c["muted"],
            font=("Segoe UI", 9)
        ).pack(anchor="w", pady=(4, 15))

        self.name_entry = self.add_field(
            outer, "TEMPLATE NAME", self.name_var
        )

        self.add_field(
            outer, "CATEGORY", self.category_var
        )

        self.add_field(
            outer, "EMAIL SUBJECT", self.subject_var
        )

        tk.Label(
            outer,
            text="EMAIL BODY",
            bg=c["bg"],
            fg=c["muted"],
            font=("Segoe UI", 8, "bold")
        ).pack(anchor="w", pady=(15, 6))

        body_frame = tk.Frame(outer, bg=c["input"])
        body_frame.pack(fill="both", expand=True)

        self.body_text = tk.Text(
            body_frame,
            bg=c["input"],
            fg=c["text"],
            insertbackground=c["text"],
            selectbackground=c["accent"],
            font=("Segoe UI", 10),
            relief="flat",
            bd=0,
            wrap="word",
            padx=12,
            pady=12,
            undo=True
        )

        scrollbar = ttk.Scrollbar(
            body_frame,
            orient="vertical",
            command=self.body_text.yview
        )

        self.body_text.configure(
            yscrollcommand=scrollbar.set
        )

        self.body_text.pack(
            side="left",
            fill="both",
            expand=True
        )

        scrollbar.pack(side="right", fill="y")

        self.body_text.insert(
            "1.0",
            self.original.get("body", "")
        )

        tk.Label(
            outer,
            text="Placeholder example: {{CUSTOMER_NAME}} or {{BALANCE}}",
            bg=c["bg"],
            fg=c["muted"],
            font=("Segoe UI", 8)
        ).pack(anchor="w", pady=(7, 0))

        buttons = tk.Frame(outer, bg=c["bg"])
        buttons.pack(fill="x", pady=(15, 0))

        make_button(
            buttons, "Cancel", self.cancel, c
        ).pack(side="right", padx=(8, 0))

        make_button(
            buttons, "Save template", self.save, c, primary=True
        ).pack(side="right")

        self.bind("<Control-s>", lambda _: self.save())
        self.bind("<Escape>", lambda _: self.cancel())

    def add_field(self, parent, label, variable):

        c = self.colors

        tk.Label(
            parent,
            text=label,
            bg=c["bg"],
            fg=c["muted"],
            font=("Segoe UI", 8, "bold")
        ).pack(anchor="w", pady=(9, 5))

        entry = make_entry(parent, variable, c)
        entry.pack(fill="x", ipady=9, padx=1)

        return entry

    def save(self):

        result = {
            "name": self.name_var.get().strip(),
            "category": self.category_var.get().strip() or "General",
            "subject": self.subject_var.get().strip(),
            "body": self.body_text.get("1.0", "end-1c").strip()
        }

        if not result["name"]:
            messagebox.showwarning(
                "Missing name",
                "Enter a name for this template.",
                parent=self
            )
            self.name_entry.focus_set()
            return

        if not result["body"]:
            messagebox.showwarning(
                "Missing message",
                "Enter an email body.",
                parent=self
            )
            self.body_text.focus_set()
            return

        self.result = result
        self.destroy()

    def cancel(self):
        self.result = None
        self.destroy()


# ============================================================
# SETTINGS
# ============================================================

class SettingsWindow(tk.Toplevel):

    def __init__(self, parent, app):

        super().__init__(parent)

        self.app = app
        self.colors = app.colors
        self.result = None

        self.settings = app.settings.copy()

        self.title("Mailbox Settings")
        self.geometry("470x510")
        self.resizable(False, False)
        self.configure(bg=self.colors["bg"])
        self.transient(parent)

        self.build()

        self.grab_set()
        self.focus_force()

    def build(self):

        c = self.colors

        outer = tk.Frame(self, bg=c["bg"], padx=24, pady=22)
        outer.pack(fill="both", expand=True)

        tk.Label(
            outer,
            text="Settings",
            bg=c["bg"],
            fg=c["text"],
            font=("Segoe UI", 21, "bold")
        ).pack(anchor="w")

        tk.Label(
            outer,
            text="Customize your workspace.",
            bg=c["bg"],
            fg=c["muted"],
            font=("Segoe UI", 9)
        ).pack(anchor="w", pady=(4, 20))

        self.theme_var = tk.StringVar(
            value=self.settings.get("theme", "Dark")
        )

        self.section(outer, "APPEARANCE")

        theme_frame = tk.Frame(outer, bg=c["bg"])
        theme_frame.pack(fill="x", pady=9)

        for theme in ("Dark", "Light"):
            tk.Radiobutton(
                theme_frame,
                text=theme,
                variable=self.theme_var,
                value=theme,
                bg=c["bg"],
                fg=c["text"],
                selectcolor=c["surface"],
                activebackground=c["bg"],
                activeforeground=c["text"],
                font=("Segoe UI", 10)
            ).pack(side="left", padx=(0, 20))

        self.section(outer, "ACCENT COLOR")

        color_frame = tk.Frame(outer, bg=c["bg"])
        color_frame.pack(fill="x", pady=8)

        self.accent = self.settings.get("accent", "#819CF7")

        self.color_preview = tk.Label(
            color_frame,
            text="      ",
            bg=self.accent
        )
        self.color_preview.pack(side="left", padx=(0, 12))

        make_button(
            color_frame,
            "Choose color",
            self.choose_color,
            c
        ).pack(side="left")

        self.section(outer, "DEFAULT SIGNATURE")

        self.signature = tk.Text(
            outer,
            height=4,
            bg=c["input"],
            fg=c["text"],
            insertbackground=c["text"],
            relief="flat",
            font=("Segoe UI", 9),
            padx=10,
            pady=9
        )

        self.signature.pack(fill="x", pady=(8, 10))

        self.signature.insert(
            "1.0",
            self.settings.get("signature", "")
        )

        self.include_signature = tk.BooleanVar(
            value=self.settings.get("include_signature", False)
        )

        self.copy_subject = tk.BooleanVar(
            value=self.settings.get("copy_subject", True)
        )

        for label, variable in [
            ("Append signature when copying", self.include_signature),
            ("Include subject when copying", self.copy_subject)
        ]:

            tk.Checkbutton(
                outer,
                text=label,
                variable=variable,
                bg=c["bg"],
                fg=c["text"],
                selectcolor=c["surface"],
                activebackground=c["bg"],
                activeforeground=c["text"],
                font=("Segoe UI", 9)
            ).pack(anchor="w", pady=3)

        make_button(
            outer,
            "Save settings",
            self.save,
            c,
            primary=True
        ).pack(fill="x", pady=(18, 0))

    def section(self, parent, title):

        tk.Label(
            parent,
            text=title,
            bg=self.colors["bg"],
            fg=self.colors["muted"],
            font=("Segoe UI", 8, "bold")
        ).pack(anchor="w", pady=(8, 0))

    def choose_color(self):

        result = colorchooser.askcolor(
            color=self.accent,
            parent=self
        )

        if result and result[1]:
            self.accent = result[1]
            self.color_preview.configure(bg=self.accent)

    def save(self):

        self.result = {
            "theme": self.theme_var.get(),
            "accent": self.accent,
            "signature": self.signature.get("1.0", "end-1c").strip(),
            "include_signature": self.include_signature.get(),
            "copy_subject": self.copy_subject.get()
        }

        self.app.settings = self.result
        self.app.save_settings()

        self.destroy()


# ============================================================
# MAIN APPLICATION
# ============================================================

class Mailbox:

    PATTERN = re.compile(
        r"\{\{\s*([A-Za-z0-9_ ]+?)\s*\}\}"
    )

    def __init__(self, root):

        initialize_storage()

        self.root = root

        self.templates = self.load_templates()
        self.settings = self.load_settings()

        self.colors = {}
        self.filtered = []
        self.selected_index = None

        self.placeholder_vars = {}
        self.placeholder_entries = {}

        self.search_var = tk.StringVar()
        self.category_var = tk.StringVar(value="All")

        self.apply_theme()

        self.search_var.trace_add(
            "write",
            lambda *_: self.refresh_list()
        )

    # --------------------------------------------------------
    # LOAD / SAVE
    # --------------------------------------------------------

    def load_templates(self):

        data = load_json(DATA_FILE, DEFAULT_TEMPLATES)

        if not isinstance(data, list):
            return [item.copy() for item in DEFAULT_TEMPLATES]

        valid = []

        for item in data:

            if not isinstance(item, dict):
                continue

            if not all(
                isinstance(item.get(key, ""), str)
                for key in ("name", "category", "subject", "body")
            ):
                continue

            if not item.get("name", "").strip():
                continue

            if not item.get("body", "").strip():
                continue

            valid.append(item)

        return valid

    def load_settings(self):

        data = load_json(SETTINGS_FILE, DEFAULT_SETTINGS)

        if not isinstance(data, dict):
            data = {}

        settings = DEFAULT_SETTINGS.copy()
        settings.update(data)

        if settings["theme"] not in THEMES:
            settings["theme"] = "Dark"

        if not re.fullmatch(r"#[0-9a-fA-F]{6}", settings["accent"]):
            settings["accent"] = DEFAULT_SETTINGS["accent"]

        return settings

    def save_templates(self):
        save_json(DATA_FILE, self.templates)

    def save_settings(self):
        save_json(SETTINGS_FILE, self.settings)

    # --------------------------------------------------------
    # THEME
    # --------------------------------------------------------

    def apply_theme(self):

        self.colors = THEMES[
            self.settings.get("theme", "Dark")
        ].copy()

        self.colors["accent"] = self.settings.get(
            "accent", "#819CF7"
        )

        self.build()

    # --------------------------------------------------------
    # MAIN WINDOW
    # --------------------------------------------------------

    def build(self):

        for widget in self.root.winfo_children():
            widget.destroy()

        c = self.colors

        self.root.title("Mailbox | Email Templates")
        self.root.geometry("1160x760")
        self.root.minsize(900, 620)
        self.root.configure(bg=c["bg"])

        self.main = tk.Frame(
            self.root,
            bg=c["bg"],
            padx=22,
            pady=20
        )

        self.main.pack(fill="both", expand=True)

        self.main.grid_columnconfigure(0, weight=1, minsize=275)
        self.main.grid_columnconfigure(1, weight=2)
        self.main.grid_rowconfigure(1, weight=1)

        self.build_header()
        self.build_sidebar()
        self.build_workspace()
        self.build_footer()

        self.refresh_list()

    def build_header(self):

        c = self.colors

        header = tk.Frame(self.main, bg=c["bg"])
        header.grid(
            row=0,
            column=0,
            columnspan=2,
            sticky="ew",
            pady=(0, 18)
        )

        tk.Label(
            header,
            text="mailbox",
            bg=c["bg"],
            fg=c["text"],
            font=("Segoe UI", 23, "bold")
        ).pack(side="left")

        tk.Label(
            header,
            text="EMAIL WORKSPACE",
            bg=c["bg"],
            fg=c["muted"],
            font=("Segoe UI", 8, "bold")
        ).pack(side="left", padx=12, pady=(10, 0))

        make_button(
            header,
            "Settings",
            self.open_settings,
            c
        ).pack(side="right")

    # --------------------------------------------------------
    # SIDEBAR
    # --------------------------------------------------------

    def build_sidebar(self):

        c = self.colors

        side = tk.Frame(
            self.main,
            bg=c["panel"],
            padx=15,
            pady=16
        )

        side.grid(
            row=1,
            column=0,
            sticky="nsew",
            padx=(0, 12)
        )

        heading = tk.Frame(side, bg=c["panel"])
        heading.pack(fill="x", pady=(0, 13))

        tk.Label(
            heading,
            text="Templates",
            bg=c["panel"],
            fg=c["text"],
            font=("Segoe UI", 13, "bold")
        ).pack(side="left")

        self.count_label = tk.Label(
            heading,
            text="0",
            bg=c["surface"],
            fg=c["muted"],
            padx=9,
            pady=3,
            font=("Segoe UI", 8, "bold")
        )
        self.count_label.pack(side="right")

        self.search_entry = make_entry(
            side,
            self.search_var,
            c
        )

        self.search_entry.pack(fill="x", ipady=9, pady=(0, 10))

        self.search_entry.insert(0, "")

        self.category_box = ttk.Combobox(
            side,
            textvariable=self.category_var,
            state="readonly",
            values=["All"],
            font=("Segoe UI", 9)
        )

        self.category_box.pack(fill="x", pady=(0, 12))

        self.category_box.bind(
            "<<ComboboxSelected>>",
            lambda _: self.refresh_list()
        )

        list_frame = tk.Frame(side, bg=c["panel"])
        list_frame.pack(fill="both", expand=True)

        self.listbox = tk.Listbox(
            list_frame,
            bg=c["panel"],
            fg=c["text"],
            selectbackground=c["surface"],
            selectforeground=c["text"],
            font=("Segoe UI", 10),
            relief="flat",
            bd=0,
            highlightthickness=0,
            activestyle="none",
            selectborderwidth=0
        )

        scrollbar = ttk.Scrollbar(
            list_frame,
            orient="vertical",
            command=self.listbox.yview
        )

        self.listbox.configure(
            yscrollcommand=scrollbar.set
        )

        self.listbox.pack(side="left", fill="both", expand=True)
        scrollbar.pack(side="right", fill="y")

        self.listbox.bind(
            "<<ListboxSelect>>",
            self.on_select
        )

        self.listbox.bind(
            "<Double-Button-1>",
            lambda _: self.copy_email()
        )

        make_button(
            side,
            "+  New template",
            self.new_template,
            c,
            primary=True
        ).pack(fill="x", pady=(13, 7))

        actions = tk.Frame(side, bg=c["panel"])
        actions.pack(fill="x")

        make_button(
            actions,
            "Edit",
            self.edit_template,
            c
        ).pack(side="left", fill="x", expand=True, padx=(0, 3))

        make_button(
            actions,
            "Copy",
            self.duplicate_template,
            c
        ).pack(side="left", fill="x", expand=True, padx=3)

        make_button(
            actions,
            "Delete",
            self.delete_template,
            c,
            danger=True
        ).pack(side="left", fill="x", expand=True, padx=(3, 0))

    # --------------------------------------------------------
    # WORKSPACE
    # --------------------------------------------------------

    def build_workspace(self):

        c = self.colors

        panel = tk.Frame(
            self.main,
            bg=c["panel"],
            padx=19,
            pady=18
        )

        panel.grid(
            row=1,
            column=1,
            sticky="nsew"
        )

        panel.grid_columnconfigure(0, weight=1)
        panel.grid_rowconfigure(4, weight=1)

        tk.Label(
            panel,
            text="Email preview",
            bg=c["panel"],
            fg=c["text"],
            font=("Segoe UI", 15, "bold")
        ).grid(row=0, column=0, sticky="w")

        self.template_title = tk.Label(
            panel,
            text="Select a template",
            bg=c["panel"],
            fg=c["muted"],
            font=("Segoe UI", 9)
        )

        self.template_title.grid(
            row=1,
            column=0,
            sticky="w",
            pady=(5, 15)
        )

        tk.Label(
            panel,
            text="SUBJECT",
            bg=c["panel"],
            fg=c["muted"],
            font=("Segoe UI", 8, "bold")
        ).grid(row=2, column=0, sticky="w")

        self.subject_preview = tk.Label(
            panel,
            text="No subject selected",
            bg=c["surface"],
            fg=c["text"],
            anchor="w",
            justify="left",
            padx=12,
            pady=11,
            font=("Segoe UI", 10),
            wraplength=650
        )

        self.subject_preview.grid(
            row=3,
            column=0,
            sticky="ew",
            pady=(6, 14)
        )

        # BODY

        body_frame = tk.Frame(panel, bg=c["input"])
        body_frame.grid(
            row=4,
            column=0,
            sticky="nsew"
        )

        body_frame.grid_rowconfigure(0, weight=1)
        body_frame.grid_columnconfigure(0, weight=1)

        self.body_preview = tk.Text(
            body_frame,
            bg=c["input"],
            fg=c["text"],
            insertbackground=c["text"],
            selectbackground=c["accent"],
            font=("Segoe UI", 10),
            relief="flat",
            bd=0,
            wrap="word",
            padx=13,
            pady=13,
            state="disabled"
        )

        body_scroll = ttk.Scrollbar(
            body_frame,
            orient="vertical",
            command=self.body_preview.yview
        )

        self.body_preview.configure(
            yscrollcommand=body_scroll.set
        )

        self.body_preview.grid(
            row=0, column=0, sticky="nsew"
        )

        body_scroll.grid(
            row=0, column=1, sticky="ns"
        )

        # PLACEHOLDERS

        self.placeholder_section = tk.Frame(
            panel,
            bg=c["panel"]
        )

        self.placeholder_section.grid(
            row=5,
            column=0,
            sticky="ew",
            pady=(13, 0)
        )

        self.placeholder_header = tk.Frame(
            self.placeholder_section,
            bg=c["panel"]
        )
        self.placeholder_header.pack(fill="x")

        tk.Label(
            self.placeholder_header,
            text="Personalize email",
            bg=c["panel"],
            fg=c["text"],
            font=("Segoe UI", 10, "bold")
        ).pack(side="left")

        tk.Label(
            self.placeholder_header,
            text="EDIT FIELDS",
            bg=c["panel"],
            fg=c["muted"],
            font=("Segoe UI", 7, "bold")
        ).pack(side="right")

        self.placeholder_container = tk.Frame(
            self.placeholder_section,
            bg=c["panel"]
        )

        self.placeholder_container.pack(fill="x", pady=(7, 0))

        # COPY

        make_button(
            panel,
            "Copy completed email",
            self.copy_email,
            c,
            primary=True
        ).grid(
            row=6,
            column=0,
            sticky="ew",
            pady=(14, 0),
            ipady=3
        )

    # --------------------------------------------------------
    # FOOTER
    # --------------------------------------------------------

    def build_footer(self):

        c = self.colors

        footer = tk.Frame(self.main, bg=c["bg"])
        footer.grid(
            row=2,
            column=0,
            columnspan=2,
            sticky="ew",
            pady=(12, 0)
        )

        self.status_label = tk.Label(
            footer,
            text="Ready",
            bg=c["bg"],
            fg=c["success"],
            font=("Segoe UI", 8)
        )
        self.status_label.pack(side="left")

        tk.Label(
            footer,
            text="LOCAL STORAGE",
            bg=c["bg"],
            fg=c["muted"],
            font=("Segoe UI", 8)
        ).pack(side="right")

    # --------------------------------------------------------
    # REFRESH LIST
    # --------------------------------------------------------

    def refresh_list(self, preserve_index=None):

        c = self.colors

        categories = sorted(set(
            t.get("category", "General")
            for t in self.templates
        ))

        options = ["All"] + categories

        self.category_box.configure(values=options)

        if self.category_var.get() not in options:
            self.category_var.set("All")

        search = self.search_var.get().lower().strip()
        category = self.category_var.get()

        self.listbox.delete(0, tk.END)
        self.filtered = []

        for index, template in enumerate(self.templates):

            if category != "All":
                if template.get("category", "General") != category:
                    continue

            searchable = " ".join([
                template.get("name", ""),
                template.get("category", ""),
                template.get("subject", ""),
                template.get("body", "")
            ]).lower()

            if search and search not in searchable:
                continue

            self.filtered.append(index)

            self.listbox.insert(
                tk.END,
                "   " + template["name"]
            )

        self.count_label.configure(
            text=str(len(self.filtered))
        )

        self.selected_index = None
        self.clear_preview()

        if preserve_index is not None and preserve_index in self.filtered:
            position = self.filtered.index(preserve_index)

            self.listbox.selection_set(position)
            self.listbox.activate(position)
            self.listbox.see(position)

            self.selected_index = preserve_index
            self.display_template(self.templates[preserve_index])

    # --------------------------------------------------------
    # SELECT
    # --------------------------------------------------------

    def on_select(self, event=None):

        selection = self.listbox.curselection()

        if not selection:
            return

        position = selection[0]
        index = self.filtered[position]

        self.selected_index = index

        self.display_template(self.templates[index])

    def display_template(self, template):

        self.template_title.configure(
            text=f"{template.get('category', 'General')}  /  {template['name']}"
        )

        self.create_placeholders(template)
        self.update_preview()

    def clear_preview(self):

        self.template_title.configure(text="Select a template")
        self.subject_preview.configure(text="No subject selected")

        self.body_preview.configure(state="normal")
        self.body_preview.delete("1.0", tk.END)
        self.body_preview.configure(state="disabled")

        self.placeholder_vars = {}
        self.placeholder_entries = {}

        for widget in self.placeholder_container.winfo_children():
            widget.destroy()

    # --------------------------------------------------------
    # PLACEHOLDER SYSTEM
    # --------------------------------------------------------

    def create_placeholders(self, template):

        c = self.colors

        for widget in self.placeholder_container.winfo_children():
            widget.destroy()

        self.placeholder_vars = {}
        self.placeholder_entries = {}

        combined = (
            template.get("subject", "") + "\n" +
            template.get("body", "")
        )

        placeholders = list(dict.fromkeys(
            self.PATTERN.findall(combined)
        ))

        if not placeholders:

            tk.Label(
                self.placeholder_container,
                text="No placeholders in this template.",
                bg=c["panel"],
                fg=c["muted"],
                font=("Segoe UI", 9)
            ).pack(anchor="w")

            return

        for i, key in enumerate(placeholders):

            row = i // 2
            column = i % 2

            frame = tk.Frame(
                self.placeholder_container,
                bg=c["panel"]
            )

            frame.grid(
                row=row,
                column=column,
                sticky="ew",
                padx=(0, 8) if column == 0 else (8, 0),
                pady=4
            )

            self.placeholder_container.grid_columnconfigure(
                column,
                weight=1
            )

            tk.Label(
                frame,
                text=key.replace("_", " ").title(),
                bg=c["panel"],
                fg=c["muted"],
                font=("Segoe UI", 8, "bold")
            ).pack(anchor="w", pady=(0, 5))

            variable = tk.StringVar(value="")

            self.placeholder_vars[key] = variable

            entry = make_entry(frame, variable, c)

            entry.pack(fill="x", ipady=8)

            self.placeholder_entries[key] = entry

            # Live update when the user types or pastes.

            variable.trace_add(
                "write",
                lambda *args: self.update_preview()
            )

    def render(self, content):

        result = content

        for key, variable in self.placeholder_vars.items():

            pattern = (
                r"\{\{\s*" +
                re.escape(key) +
                r"\s*\}\}"
            )

            result = re.sub(
                pattern,
                lambda match: variable.get(),
                result,
                flags=re.IGNORECASE
            )

        return result

    # --------------------------------------------------------
    # LIVE PREVIEW
    # --------------------------------------------------------

    def update_preview(self):

        if self.selected_index is None:
            return

        template = self.templates[self.selected_index]

        subject = self.render(
            template.get("subject", "")
        )

        body = self.render(
            template.get("body", "")
        )

        self.subject_preview.configure(
            text=subject or "No subject"
        )

        self.body_preview.configure(state="normal")

        self.body_preview.delete("1.0", tk.END)
        self.body_preview.insert("1.0", body)

        self.body_preview.configure(state="disabled")

    # --------------------------------------------------------
    # COPY
    # --------------------------------------------------------

    def copy_email(self):

        if self.selected_index is None:
            self.set_status("Select a template first", self.colors["danger"])
            return

        template = self.templates[self.selected_index]

        subject = self.render(
            template.get("subject", "")
        )

        body = self.render(
            template.get("body", "")
        )

        if self.settings.get("include_signature"):

            signature = self.settings.get("signature", "").strip()

            if signature:
                body = body.rstrip() + "\n\n" + signature

        if self.settings.get("copy_subject", True) and subject:
            output = f"Subject: {subject}\n\n{body}"
        else:
            output = body

        try:

            self.root.clipboard_clear()
            self.root.clipboard_append(output)
            self.root.update()

            self.set_status(
                "Email copied to clipboard",
                self.colors["success"]
            )

        except tk.TclError:

            self.set_status(
                "Clipboard unavailable",
                self.colors["danger"]
            )

    # --------------------------------------------------------
    # EDITOR WINDOW HANDLING
    # --------------------------------------------------------

    def open_editor(self, template=None):

        editor = TemplateEditor(
            self.root,
            self.colors,
            template
        )

        self.root.wait_window(editor)

        return editor.result

    # --------------------------------------------------------
    # CREATE
    # --------------------------------------------------------

    def new_template(self):

        result = self.open_editor()

        if result is None:
            return

        self.templates.append(result)

        self.save_templates()

        new_index = len(self.templates) - 1

        self.search_var.set("")
        self.category_var.set("All")

        self.refresh_list(preserve_index=new_index)

        self.set_status(
            "Template created",
            self.colors["success"]
        )

    # --------------------------------------------------------
    # EDIT
    # --------------------------------------------------------

    def edit_template(self):

        if self.selected_index is None:
            self.set_status("Select a template first", self.colors["danger"])
            return

        index = self.selected_index

        result = self.open_editor(
            self.templates[index].copy()
        )

        if result is None:
            return

        self.templates[index] = result

        self.save_templates()

        self.search_var.set("")
        self.category_var.set("All")

        self.refresh_list(preserve_index=index)

        self.set_status(
            "Template updated",
            self.colors["success"]
        )

    # --------------------------------------------------------
    # DUPLICATE
    # --------------------------------------------------------

    def duplicate_template(self):

        if self.selected_index is None:
            self.set_status("Select a template first", self.colors["danger"])
            return

        template = self.templates[self.selected_index].copy()
        template["name"] += " (Copy)"

        self.templates.append(template)

        self.save_templates()

        index = len(self.templates) - 1

        self.search_var.set("")
        self.category_var.set("All")

        self.refresh_list(preserve_index=index)

        self.set_status(
            "Template duplicated",
            self.colors["success"]
        )

    # --------------------------------------------------------
    # DELETE
    # --------------------------------------------------------

    def delete_template(self):

        if self.selected_index is None:
            self.set_status("Select a template first", self.colors["danger"])
            return

        index = self.selected_index
        name = self.templates[index]["name"]

        confirm = messagebox.askyesno(
            "Delete template",
            f"Are you sure you want to delete:\n\n{name}?",
            parent=self.root
        )

        if not confirm:
            return

        del self.templates[index]

        self.save_templates()
        self.refresh_list()

        self.set_status(
            "Template deleted",
            self.colors["success"]
        )

    # --------------------------------------------------------
    # SETTINGS
    # --------------------------------------------------------

    def open_settings(self):

        window = SettingsWindow(self.root, self)

        self.root.wait_window(window)

        if window.result is None:
            return

        self.save_settings()
        self.apply_theme()

        self.set_status(
            "Settings saved",
            self.colors["success"]
        )

    # --------------------------------------------------------
    # STATUS
    # --------------------------------------------------------

    def set_status(self, message, color):

        self.status_label.configure(
            text=message,
            fg=color
        )


# ============================================================
# START APPLICATION
# ============================================================

def main():

    root = tk.Tk()

    app = Mailbox(root)

    root.mainloop()


if __name__ == "__main__":
    main()
