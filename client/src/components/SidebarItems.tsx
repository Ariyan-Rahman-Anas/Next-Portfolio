import { SidebarItemI } from '@/types/home.types';
import { LayoutDashboard, Home, InfoIcon, Blinds, Inbox, BriefcaseBusiness } from 'lucide-react';

export const SidebarItems: SidebarItemI[] = [
  {
    id: 'home',
    label: 'Home',
    icon: Home,
    path: '/',
    type: 'single',
  },
  {
    id: 'aboutMe',
    label: 'About Me',
    icon: InfoIcon,
    path: '/about-me',
    type: 'single',
  },
  {
    id: 'projects',
    label: 'Projects',
    icon: BriefcaseBusiness,
    path: '/projects',
    type: 'single',
  },
  {
    id: 'blogs',
    label: 'Blogs',
    icon: Blinds,
    path: '/blogs',
    type: 'single',
  },
  {
    id: 'create-resume',
    label: 'Create Resume',
    icon: Inbox,
    path: '/create-resume',
    type: 'single',
  },
  {
    id: 'dashboard',
    label: 'Dashboard',
    icon: LayoutDashboard,
    type: 'expandable',
    children: [
      {
        id: 'manage-students',
        label: 'Projects',
        icon: BriefcaseBusiness,
        path: '/dashboard/projects',
      },
      {
        id: 'blog-create',
        label: 'Blogs',
        icon: Blinds,
        path: '/dashboard/blogs',
      },
    ],
  },
];