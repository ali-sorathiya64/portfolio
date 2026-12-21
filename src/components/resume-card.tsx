"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { ChevronRightIcon } from "lucide-react";
import Link from "next/link";
import React from "react";

interface ResumeCardProps {
  logoUrl: string;
  altText: string;
  title: string;
  subtitle?: string;
  href?: string;
  badges?: readonly string[];
  period: string;
  description?: string;
}

export const ResumeCard = ({
  logoUrl,
  altText,
  title,
  subtitle,
  href,
  badges,
  period,
  description,
}: ResumeCardProps) => {
  const [isExpanded, setIsExpanded] = React.useState(false);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => {
    if (description) {
      e.preventDefault();
      setIsExpanded(!isExpanded);
    }
  };

  return (
    <Link
      href={href || "#"}
      className="block cursor-pointer"
      onClick={handleClick}
    >
      <Card className="flex">
        <div className="flex-none">
          <Avatar className="border size-12 m-auto bg-muted-background dark:bg-foreground">
            <AvatarImage
              src={logoUrl}
              alt={altText}
              className="object-contain"
            />
            <AvatarFallback>{altText[0]}</AvatarFallback>
          </Avatar>
        </div>
        <div className="flex-grow min-w-0 ml-4 flex-col group">
          <CardHeader>
            <div className="grid grid-cols-1 gap-y-1 sm:grid-cols-[minmax(0,1fr)_auto] sm:gap-x-3">
              <h3 className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1 text-xs font-semibold leading-5 sm:text-sm">
                <span>{title}</span>
                <span className="inline-flex items-center gap-1">
                  {badges?.map((badge) => (
                    <Badge
                      key={badge}
                      variant="secondary"
                      className="inline-flex h-5 items-center whitespace-nowrap px-2 py-0 text-[10px] leading-none sm:text-xs"
                    >
                      {badge}
                    </Badge>
                  ))}
                  {description && (
                    <ChevronRightIcon
                      className={cn(
                        "size-4 shrink-0 opacity-100 transition-all duration-300 ease-out sm:opacity-0 sm:group-hover:translate-x-1 sm:group-hover:opacity-100",
                        isExpanded ? "rotate-90" : "rotate-0"
                      )}
                    />
                  )}
                </span>
              </h3>

              {subtitle && (
                <div className="font-sans text-xs sm:col-start-1">
                  {subtitle}
                </div>
              )}

              <div className="text-[11px] leading-5 tabular-nums text-muted-foreground sm:col-start-2 sm:row-start-1 sm:whitespace-nowrap sm:text-right sm:text-sm">
                {period}
              </div>
            </div>
          </CardHeader>

          {description && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{
                opacity: isExpanded ? 1 : 0,
                height: isExpanded ? "auto" : 0,
              }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden text-xs sm:text-sm"
            >
              <div className="pt-2">{description}</div>
            </motion.div>
          )}
        </div>
      </Card>
    </Link>
  );
};