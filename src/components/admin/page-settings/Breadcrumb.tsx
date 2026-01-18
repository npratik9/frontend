import type { ReactNode } from "react";
import { NavLink } from "react-router";

interface ILinkType {
  title: string, url?: string, icon?: ReactNode
}
interface IBreadCrumbComponentProps{
  links: Array<ILinkType>
}

export const BreadCrumbComponent = ({links}: Readonly<IBreadCrumbComponentProps>) => {
  return (
    <>
      <nav className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-4">
        <ol className="list-none p-0 inline-flex">
          <li className="flex items-center">
            <NavLink
              to="/admin"
              className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-200"
            >
              Admin
            </NavLink>
            <span className="mx-2">/</span>
          </li>

          {links &&
            links.map((item: ILinkType, ind: number) => (
              <li className="flex items-center" key={ind}>
                {item.url ? (
                  <>
                    <NavLink
                      to={item.url}
                      className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-200"
                    >
                      {item.icon} {item.title}
                    </NavLink>
                    <span className="mx-2">/</span>
                  </>
                ) : (
                  <>
                    <span className="text-gray-700 dark:text-gray-300">
                      {item.icon} {item.title}
                    </span>
                  </>
                )}
              </li>
            ))}
        </ol>
      </nav>
    </>
  );
}