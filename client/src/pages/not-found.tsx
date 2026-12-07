import React from "react";
import { Link } from "wouter";
import { Shell } from "@/components/Shell";

export default function NotFound() {
  return (
    <Shell>
      <h1 className="text-hero leading-display">not found</h1>
      <p className="mt-s4 text-body-md leading-body text-muted">
        nothing at that address.{" "}
        <Link href="/" className="text-iris">
          back to the index
        </Link>
        .
      </p>
    </Shell>
  );
}
