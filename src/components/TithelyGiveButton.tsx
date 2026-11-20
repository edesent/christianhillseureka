"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    tithelyGive?: {
      open: (options: { form: string }) => void;
    };
  }
}

type TithelyGiveButtonProps = {
  formId: string;
  fallbackUrl: string;
  label: string;
};

export default function TithelyGiveButton({ formId, fallbackUrl, label }: TithelyGiveButtonProps) {
  useEffect(() => {
    if (window.tithelyGive || document.querySelector('script[data-tithely-give="true"]')) {
      return;
    }

    const script = document.createElement("script");
    script.src = "https://static.tithely.com/give/give.js";
    script.async = true;
    script.dataset.tithelyGive = "true";
    document.body.appendChild(script);
  }, []);

  const openGivingForm = () => {
    if (window.tithelyGive) {
      window.tithelyGive.open({ form: formId });
      return;
    }

    window.open(fallbackUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <>
      <button
        type="button"
        className="tithely-give-button btn btn-gold mt-5"
        data-form={formId}
        data-ready="true"
        onClick={openGivingForm}
      >
        {label}
      </button>
      <p className="mt-4 text-sm text-muted">
        If the giving window does not open, use the{" "}
        <a className="underline underline-offset-4" href={fallbackUrl} rel="noreferrer">
          secure Tithe.ly form
        </a>
        .
      </p>
    </>
  );
}
