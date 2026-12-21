"use client";

import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { IoClose } from "react-icons/io5";
import styles from "./CustomPopup.module.css";

const CLOSE_MS = 240;

const CustomPopup = ({
  isOpen = true,
  onclose,
  onClose,
  children,
  wide = false,
  closeIcon = true,
  maxWidth,
  className = "",
}) => {
  const handleClose = onclose || onClose || (() => {});

  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);
  const [isClosing, setIsClosing] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return undefined;

    if (isOpen) {
      setVisible(true);
      setIsClosing(false);
      return undefined;
    }

    if (!visible) return undefined;

    setIsClosing(true);
    const timeoutId = window.setTimeout(() => {
      setVisible(false);
      setIsClosing(false);
    }, CLOSE_MS);

    return () => window.clearTimeout(timeoutId);
  }, [isOpen, mounted, visible]);

  useEffect(() => {
    if (!mounted || !visible) return undefined;

    const scrollY = window.scrollY;
    const prev = {
      overflow: document.body.style.overflow,
      position: document.body.style.position,
      top: document.body.style.top,
      width: document.body.style.width,
    };

    document.body.style.overflow = "hidden";
    document.body.style.position = "fixed";
    document.body.style.top = `-${scrollY}px`;
    document.body.style.width = "100%";

    const onKeyDown = (e) => {
      if (e.key === "Escape") handleClose();
    };
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prev.overflow;
      document.body.style.position = prev.position;
      document.body.style.top = prev.top;
      document.body.style.width = prev.width;
      window.scrollTo({ top: scrollY, left: 0, behavior: "instant" });
    };
  }, [mounted, visible]);

  if (!mounted || !visible) return null;

  return createPortal(
    <div className={`${styles.root} ${isClosing ? styles.closing : ""}`}>
      <div className={styles.overlay}>
        <div
          className={`${styles.popup} ${wide ? styles.popupWide : ""} ${
            className || ""
          }`}
          style={maxWidth ? { maxWidth } : undefined}
          role="dialog"
          aria-modal="true"
          onClick={(e) => e.stopPropagation()}
        >
          {children}

          {closeIcon && (
            <button
              type="button"
              className={styles.closeBtn}
              onClick={handleClose}
              aria-label="Close"
            >
              <IoClose size={20} color="#555" />
            </button>
          )}
        </div>
      </div>
    </div>,
    document.body,
  );
};

export default CustomPopup;
