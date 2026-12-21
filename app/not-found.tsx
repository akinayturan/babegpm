import React from "react";
import Link from "next/link";

export default function NotFoundPage() {
    return (
        <div className="simple-page">
            <h1>404</h1>
            <p>Aradığınız sayfa bulunamadı. Ana sayfadan devam edebilirsiniz.</p>
            <Link className="btn btn--primary" href="/">Ana Sayfaya Dön</Link>
        </div>
    )
}
