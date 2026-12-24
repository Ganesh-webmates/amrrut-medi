"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./Breadcrumb.module.css";

const Breadcrumb = ({
  title,
  backgroundImage = "/images/breadcrumb-bg.jpg",
}) => {
  const pathname = usePathname() || "/";
  const paths = pathname.split("/").filter(Boolean);

  const pageTitle =
    title ||
    paths[paths.length - 1]
      ?.replace(/-/g, " ")
      .replace(/\b\w/g, (char) => char.toUpperCase()) ||
    "Home";

  return (
    <section
      className={`${styles.breadcrumbBanner}`}
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      <div className={`${styles.breadcrumbOverlay}`}></div>

      <div className={`${styles.breadcrumbContent}`}>
        <h1>{pageTitle}</h1>

        <nav aria-label="breadcrumb">
          <ol className={`${styles.breadcrumbList}`}>
            <li>
              <Link href="/">Home</Link>
            </li>

            {paths.map((path, index) => {
              const href = `/${paths.slice(0, index + 1).join("/")}`;
              const isLast = index === paths.length - 1;

              return (
                <React.Fragment key={href}>
                  <li className={`${styles.breadcrumbArrow}`}>&gt;</li>

                  <li>
                    {isLast ? (
                      <span>{pageTitle}</span>
                    ) : (
                      <Link href={href}>
                        {path
                          .replace(/-/g, " ")
                          .replace(/\b\w/g, (char) => char.toUpperCase())}
                      </Link>
                    )}
                  </li>
                </React.Fragment>
              );
            })}
          </ol>
        </nav>
      </div>
    </section>
  );
};

export default Breadcrumb;
