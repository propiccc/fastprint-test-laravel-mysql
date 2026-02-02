import { useEffect, useRef } from "react";
import ReactQuill, { Quill } from "react-quill";
import "react-quill/dist/quill.snow.css";

export default function QuillEditor({ paragraphClass = "default-p", ...props }) {
    const quillRef = useRef(null);
    const registeredRef = useRef(false);

    useEffect(() => {
        // Hanya register sekali
        if (!registeredRef.current) {
            const Block = Quill.import("blots/block");

            class DynamicParagraph extends Block {
                static blotName = "paragraph";
                static tagName = "p";

                static create(value) {
                    let node = super.create(value);
                    node.className = paragraphClass;
                    return node;
                }

                static formats(node) {
                    return node.className || undefined;
                }
            }

            Quill.register("formats/paragraph", DynamicParagraph, true);
            registeredRef.current = true;
        }

        if (quillRef.current) {
            const quill = quillRef.current.getEditor();

            const addClassToParagraphs = () => {
                const paragraphs = quill.container.querySelectorAll("p");
                paragraphs.forEach((p) => {
                    if (!p.className || p.className === "default-p") {
                        p.className = paragraphClass;
                    }
                });
            };

            // Tambahkan class saat inisialisasi
            addClassToParagraphs();

            // Tambahkan listener untuk tiap perubahan teks
            quill.on("text-change", addClassToParagraphs);

            return () => {
                quill.off("text-change", addClassToParagraphs);
            };
        }
    }, [paragraphClass]);

    const customModules = {
        toolbar: [
            [{ header: [1, 2, 3, 4, 5, 6, false] }],
            ["bold", "italic", "underline", "strike"],
            [{ color: [] }, { background: [] }],
            [{ list: "ordered" }, { list: "bullet" }],
            [{ indent: "-1" }, { indent: "+1" }],
            [{ align: [] }],
            ["link", "image"],
            ["clean"],
        ],
        ...props.modules,
    };

    const customFormats = [
        "header",
        "bold",
        "italic",
        "underline",
        "strike",
        "color",
        "background",
        "list",
        "bullet",
        "indent",
        "align",
        "link",
        // "image",
        "paragraph",
    ];

    return (
        <ReactQuill
            ref={quillRef}
            {...props}
            modules={customModules}
            formats={customFormats}
            className="my-editor"
            theme="snow"
        />
    );
}
