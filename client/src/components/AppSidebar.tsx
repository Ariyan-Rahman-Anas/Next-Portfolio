'use client';

import { useState, useEffect } from 'react';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { SidebarItems } from './SidebarItems';

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubItem,
  useSidebar,
} from '@/components/ui/sidebar';
import SidebarProfileInfo from './common/SidebarProfileInfo';
import { ModeToggle } from './ThemeModeToggle';

const AppSidebar = () => {
  const pathname = usePathname();
  const { state } = useSidebar();
  const [isExpanded, setIsExpanded] = useState(state === 'expanded');

  // Update when sidebar state changes
  useEffect(() => {
    setIsExpanded(state === 'expanded');
  }, [state]);

  // Check if specific path is active
  const isPathActive = (itemPath: string) => {
    return pathname === itemPath || pathname.startsWith(itemPath + '/');
  };

  // Check if a group (expandable) section should be active
  const isGroupActive = (groupId: string) => {
    return pathname.startsWith(`/dashboard/${groupId}`);
  };

  return (
    <Sidebar
      collapsible="icon"
      className={`border-none shadow-none transition-all duration-300 bg-muted ${isExpanded ? 'p-3' : 'p-2'}  `}
    >
      <SidebarContent className='bg-white px-1.5 rounded-t-md'>
        <SidebarHeader className='p-3 rounded-t-md'>
          <div className="flex items-center justify-center font-semibold">
            <SidebarProfileInfo expanded={isExpanded} />
          </div>
        </SidebarHeader>

        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {SidebarItems.map(item => (
                <SidebarMenuItem
                  key={item.id}
                  className={`my-1.5 ${isExpanded ? '' : 'flex items-center justify-center'} `}>
                  {/* SINGLE ITEMS */}
                  {item.type === 'single' ? (
                    <Link
                      href={item.path as string}
                      className={`flex items-center gap-2 py-1.5 rounded-md transition-colors font-semibold
                          ${isPathActive(item.path as string)
                          ? 'text-white bg-primary'
                          : 'text-primary hover:bg-primary hover:text-white'
                        } ${isExpanded ? 'px-3' : 'px-2 justify-center'}`}>
                      <item.icon size={20} />
                      {isExpanded && <span>{item.label}</span>}
                    </Link>
                  ) : (
                    /* EXPANDABLE ITEMS */
                    <Collapsible
                      defaultOpen={isGroupActive(item.id)}
                      className="group/collapsible">
                      <CollapsibleTrigger asChild>
                        <SidebarMenuButton
                          className={`flex items-center rounded-md transition-colors font-semibold text-primary hover:bg-primary hover:text-white ${isExpanded ? 'px-3' : 'px-2 justify-center'} cursor-pointer duration-300`}>
                          <item.icon size={20} />
                          {isExpanded && <span>{item.label}</span>}
                        </SidebarMenuButton>
                      </CollapsibleTrigger>

                      {isExpanded && (
                        <CollapsibleContent>
                          <SidebarMenuSub className="border-none">
                            {item.children?.map(child => (
                              <SidebarMenuSubItem key={child.id}>
                                <Link
                                  href={child.path as string}
                                  className={`flex items-center gap-2 px-3 py-1.5 rounded-md transition-colors ${isPathActive(child.path as string)
                                    ? 'text-white bg-primary font-semibold'
                                    : 'hover:bg-primary/20 hover:text-foreground'
                                    } duration-300`}>
                                  <span>{child.label}</span>
                                </Link>
                              </SidebarMenuSubItem>
                            ))}
                          </SidebarMenuSub>
                        </CollapsibleContent>
                      )}
                    </Collapsible>
                  )}
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className={`bg-white rounded-b-md ${isExpanded ? 'px-3' : 'px-2'}`}>
        {/* <LogoutButton isExpanded={isExpanded} /> */}
        <ModeToggle />
      </SidebarFooter>
    </Sidebar>
  );
};
export default AppSidebar;