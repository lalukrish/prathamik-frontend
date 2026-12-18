//  import React, { ReactNode, ButtonHTMLAttributes } from "react";

// interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
//   children: ReactNode;
//   size?: "sm" | "md";
//   variant?: "primary" | "outline";
//   startIcon?: ReactNode;
//   endIcon?: ReactNode;
//   className?: string;
// }

// const Button: React.FC<ButtonProps> = ({
//   children,
//   size = "md",
//   variant = "primary",
//   startIcon,
//   endIcon,
//   className = "",
//   disabled = false,
//   ...props
// }) => {
//   const sizeClasses = {
//     sm: "px-4 py-3 text-sm",
//     md: "px-5 py-3.5 text-sm",
//   };

//   const variantClasses = {
//     primary:
//       "bg-[#1E2E4F] text-white shadow-theme-xs hover:bg-[#1E2E4F] disabled:bg-brand-300",
//     outline:
//       "bg-white text-gray-700 ring-1 ring-inset ring-gray-300 hover:bg-gray-50 dark:bg-gray-800 dark:text-gray-400 dark:ring-gray-700 dark:hover:bg-white/[0.03] dark:hover:text-gray-300",
//   };

//   return (
//     <button
//       className={`inline-flex items-center justify-center font-medium gap-2 rounded-lg transition ${className} ${
//         sizeClasses[size]
//       } ${variantClasses[variant]} ${
//         disabled ? "cursor-not-allowed opacity-50" : ""
//       }`}
//       disabled={disabled}
//       {...props}
//     >
//       {startIcon && <span className="flex items-center">{startIcon}</span>}
//       {children}
//       {endIcon && <span className="flex items-center">{endIcon}</span>}
//     </button>
//   );
// };

// export default Button;import React, { ReactNode, ButtonHTMLAttributes } from "react";
 import React, { ReactNode, ButtonHTMLAttributes } from "react";
import Link from "next/link";


interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  size?: "sm" | "md";
variant?: "primary" | "secondary" | "outline";
  startIcon?: ReactNode;
  endIcon?: ReactNode;
  className?: string;
  href?: string;
}


const Button: React.FC<ButtonProps> = ({
  children,
  size = "md",
  variant = "primary",
  startIcon,
  endIcon,
  className = "",
  disabled = false,
  href,
  ...props
}) => {
  const sizeClasses = {
    sm: "px-4 py-3 text-sm",
    md: "px-5 py-3.5 text-sm",
  };


const variantClasses = {
  primary:
    "bg-[#1E2E4F] text-white shadow-theme-xs hover:bg-[#1E2E4F] disabled:bg-brand-300",
  secondary:
    "bg-white text-[#1E2E4F] ring-1 ring-inset ring-slate-300 hover:bg-slate-50",
  outline:
    "bg-white text-gray-700 ring-1 ring-inset ring-gray-300 hover:bg-gray-50 dark:bg-gray-800 dark:text-gray-400 dark:ring-gray-700 dark:hover:bg-white/[0.03] dark:hover:text-gray-300",
};
  const classes = `inline-flex items-center justify-center font-medium gap-2 rounded-lg transition ${className} ${
    sizeClasses[size]
  } ${variantClasses[variant]} ${
    disabled ? "cursor-not-allowed opacity-50" : ""
  }`;


  const content = (
    <>
      {startIcon && <span className="flex items-center">{startIcon}</span>}
      {children}
      {endIcon && <span className="flex items-center">{endIcon}</span>}
    </>
  );


  if (href) {
    return (
      <Link href={href} className={classes}>
        {content}
      </Link>
    );
  }


  return (
    <button className={classes} disabled={disabled} {...props}>
      {content}
    </button>
  );
};


export default Button;