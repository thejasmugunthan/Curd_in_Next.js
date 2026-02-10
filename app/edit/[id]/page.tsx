"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

type LinkData = {
  field_name: string;
  link: string;
};

export default function EditPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();

  const id = params.id;

  const [fieldName, setFieldName] = useState<string>("");
  const [link, setLink] = useState<string>("");

  // Load existing data
  useEffect(() => {
    if (!id) return;

    fetch(`http://localhost:5000/api/links/${id}`)
      .then((res) => res.json())
      .then((data: LinkData) => {
        setFieldName(data.field_name);
        setLink(data.link);
      });
  }, [id]);

  // Update data
  const updateData = (): void => {
    fetch(`http://localhost:5000/api/links/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        field_name: fieldName,
        link: link,
      }),
    }).then(() => {
      router.push("/");
    });
  };

  return (
    <div className="container">
      <h2>Edit Link</h2>

      <div className="form">
        <input
          placeholder="Field Name"
          value={fieldName}
          onChange={(e) => setFieldName(e.target.value)}
        />

        <input
          placeholder="Link"
          value={link}
          onChange={(e) => setLink(e.target.value)}
        />

        <button className="btn btn-add" onClick={updateData}>
          Update
        </button>
      </div>
    </div>
  );
}
