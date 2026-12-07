"use client";

import { useState } from "react";

export function AddTodoForm() {
    const [title, setTitle] = useState<string>("");

    console.log("clientで実行");

    return (
        <section>
            <label>
                <input value={title} onChange={(event) => setTitle(event.target.value)} />
            </label>
            <p>入力中：{title}</p>
            <p>今回は入力の確認まで。</p>
        </section>
    );
}