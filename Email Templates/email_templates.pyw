import tkinter as tk
from tkinter import ttk, messagebox, simpledialog
from pathlib import Path
import re
import sys


APP_NAME = "MAILBOX"
TEMPLATE_DIR = Path(__file__).resolve().parent / "Templates"


class Mailbox:
    def __init__(self, root):
        self.root = root
        self.root.title("MAILBOX")
        self.root.geometry("950x620")
        self.root.minsize(750, 480)
        self.root.configure(bg="#17191f")

        TEMPLATE_DIR.mkdir(parents=True, exist_ok=True)

        self.selected_file = None
        self.search_var = tk.StringVar()

        self.setup_style()
        self.build_interface()
        self.refresh_templates()

    def setup_style(self):
        style = ttk.Style()
        style.theme_use("clam")

        style.configure(
            "Treeview",
            background="#22252d",
            foreground="#eeeeee",
            fieldbackground="#22252d",
            borderwidth=0,
            rowheight=30
        )

        style.configure(
            "Treeview.Heading",
            background="#30343e",
            foreground="#ffffff",
            borderwidth=0
        )

        style.map(
            "Treeview",
            background=[("selected", "#465c88")],
            foreground=[("selected", "#ffffff")]
        )

    def build_interface(self):
        header = tk.Frame(self.root, bg="#17191f")
        header.pack(fill="x", padx=20, pady=(18, 12))

        tk.Label(
            header,
            text="MAILBOX",
            font=("Segoe UI", 21, "bold"),
            fg="#ffffff",
            bg="#17191f"
        ).pack(side="left")

        tk.Label(
            header,
            text="EMAIL TEMPLATE MANAGER",
            font=("Segoe UI", 9),
            fg="#858b99",
            bg="#17191f"
        ).pack(side="left", padx=14, pady=(8, 0))

        main = tk.Frame(self.root, bg="#17191f")
        main.pack(fill="both", expand=True, padx=20, pady=5)

        # Left panel
        left = tk.Frame(main, bg="#20232b", width=280)
        left.pack(side="left", fill="y", padx=(0, 12))
        left.pack_propagate(False)

        tk.Label(
            left,
            text="YOUR TEMPLATES",
            font=("Segoe UI", 10, "bold"),
            fg="#ffffff",
            bg="#20232b"
        ).pack(anchor="w", padx=14, pady=(15, 10))

        search = tk.Entry(
            left,
            textvariable=self.search_var,
            font=("Segoe UI", 10),
            bg="#30343e",
            fg="#ffffff",
            insertbackground="white",
            relief="flat"
        )
        search.pack(fill="x", padx=12, ipady=8)
        search.insert(0, "")
        self.search_var.trace_add("write", lambda *_: self.refresh_templates())

        self.template_list = tk.Listbox(
            left,
            bg="#20232b",
            fg="#eeeeee",
            selectbackground="#465c88",
            selectforeground="#ffffff",
            font=("Segoe UI", 10),
            borderwidth=0,
            highlightthickness=0,
            activestyle="none"
        )
        self.template_list.pack(fill="both", expand=True, padx=8, pady=12)
        self.template_list.bind("<<ListboxSelect>>", self.on_select)

        left_buttons = tk.Frame(left, bg="#20232b")
        left_buttons.pack(fill="x", padx=10, pady=(0, 12))

        self.make_button(left_buttons, "＋ New", self.new_template).pack(
            side="left", fill="x", expand=True, padx=2
        )

        self.make_button(left_buttons, "Delete", self.delete_template).pack(
            side="left", fill="x", expand=True, padx=2
        )

        # Right panel
        right = tk.Frame(main, bg="#20232b")
        right.pack(side="left", fill="both", expand=True)

        top = tk.Frame(right, bg="#20232b")
        top.pack(fill="x", padx=16, pady=(15, 8))

        self.title_label = tk.Label(
            top,
            text="Select a template",
            font=("Segoe UI", 13, "bold"),
            fg="#ffffff",
            bg="#20232b"
        )
        self.title_label.pack(side="left")

        self.status_label = tk.Label(
            top,
            text="",
            font=("Segoe UI", 9),
            fg="#858b99",
            bg="#20232b"
        )
        self.status_label.pack(side="right")

        self.editor = tk.Text(
            right,
            font=("Consolas", 10),
            bg="#17191f",
            fg="#eeeeee",
            insertbackground="white",
            selectbackground="#465c88",
            relief="flat",
            wrap="word",
            undo=True,
            padx=14,
            pady=14
        )
        self.editor.pack(fill="both", expand=True, padx=14, pady=8)

        bottom = tk.Frame(right, bg="#20232b")
        bottom.pack(fill="x", padx=14, pady=(5, 14))

        self.make_button(bottom, "Save Changes", self.save_template,
                         "#365b91").pack(side="left", padx=(0, 7))

        self.make_button(bottom, "Copy Text", self.copy_template,
                         "#30343e").pack(side="left", padx=7)

        self.make_button(bottom, "Open Folder", self.open_folder,
                         "#30343e").pack(side="right")

    def make_button(self, parent, text, command, color="#30343e"):
        return tk.Button(
            parent,
            text=text,
            command=command,
            bg=color,
            fg="#ffffff",
            activebackground="#526b99",
            activeforeground="#ffffff",
            font=("Segoe UI", 9, "bold"),
            relief="flat",
            borderwidth=0,
            cursor="hand2",
            padx=12,
            pady=9
        )

    def refresh_templates(self):
        current = self.selected_file
        query = self.search_var.get().strip().lower()

        self.template_list.delete(0, tk.END)
        self.files = sorted(
            TEMPLATE_DIR.glob("*.txt"),
            key=lambda p: p.name.lower()
        )

        visible_files = []

        for file in self.files:
            if query in file.stem.lower():
                visible_files.append(file)
                self.template_list.insert(tk.END, file.stem)

        self.visible_files = visible_files

        if current:
            for index, file in enumerate(visible_files):
                if file == current:
                    self.template_list.selection_set(index)
                    self.template_list.activate(index)
                    break

    def on_select(self, event=None):
        selection = self.template_list.curselection()

        if not selection:
            return

        index = selection[0]
        file = self.visible_files[index]

        self.selected_file = file

        try:
            content = file.read_text(encoding="utf-8")
        except OSError as error:
            messagebox.showerror("Read Error", str(error))
            return

        self.editor.delete("1.0", tk.END)
        self.editor.insert("1.0", content)

        self.title_label.config(text=file.stem)
        self.status_label.config(text="Loaded")

    def new_template(self):
        name = simpledialog.askstring(
            "New Template",
            "Enter a name for your template:",
            parent=self.root
        )

        if not name:
            return

        name = name.strip()
        name = re.sub(r'[<>:"/\\|?*\x00-\x1f]', "", name)
        name = name.rstrip(". ")

        if not name:
            messagebox.showwarning("Invalid Name", "Enter a valid filename.")
            return

        file = TEMPLATE_DIR / f"{name}.txt"

        if file.exists():
            messagebox.showwarning(
                "Already Exists",
                "A template with that name already exists."
            )
            return

        try:
            file.write_text("", encoding="utf-8")
        except OSError as error:
            messagebox.showerror("Create Error", str(error))
            return

        self.search_var.set("")
        self.refresh_templates()

        for index, item in enumerate(self.visible_files):
            if item == file:
                self.template_list.selection_set(index)
                self.template_list.activate(index)
                self.template_list.see(index)
                break

        self.selected_file = file
        self.editor.delete("1.0", tk.END)
        self.title_label.config(text=file.stem)
        self.status_label.config(text="New template")

        self.editor.focus_set()

    def save_template(self):
        if not self.selected_file:
            messagebox.showinfo(
                "No Template",
                "Select or create a template first."
            )
            return

        content = self.editor.get("1.0", "end-1c")

        try:
            self.selected_file.write_text(content, encoding="utf-8")
            self.status_label.config(text="Saved successfully")
        except OSError as error:
            messagebox.showerror("Save Error", str(error))

    def delete_template(self):
        if not self.selected_file:
            messagebox.showinfo("No Template", "Select a template first.")
            return

        confirm = messagebox.askyesno(
            "Delete Template",
            f"Delete '{self.selected_file.stem}' permanently?"
        )

        if not confirm:
            return

        try:
            self.selected_file.unlink()
        except OSError as error:
            messagebox.showerror("Delete Error", str(error))
            return

        self.selected_file = None
        self.editor.delete("1.0", tk.END)
        self.title_label.config(text="Select a template")
        self.status_label.config(text="")
        self.refresh_templates()

    def copy_template(self):
        content = self.editor.get("1.0", "end-1c")

        if not content.strip():
            messagebox.showinfo("Empty Template", "There is no text to copy.")
            return

        self.root.clipboard_clear()
        self.root.clipboard_append(content)
        self.root.update()

        self.status_label.config(text="Copied to clipboard")

    def open_folder(self):
        try:
            if sys.platform == "win32":
                import os
                os.startfile(str(TEMPLATE_DIR))
            elif sys.platform == "darwin":
                import subprocess
                subprocess.Popen(["open", str(TEMPLATE_DIR)])
            else:
                import subprocess
                subprocess.Popen(["xdg-open", str(TEMPLATE_DIR)])
        except Exception as error:
            messagebox.showerror("Folder Error", str(error))


if __name__ == "__main__":
    root = tk.Tk()
    app = Mailbox(root)
    root.mainloop()