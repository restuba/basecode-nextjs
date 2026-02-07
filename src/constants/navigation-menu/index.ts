import { MainMenuItem, SideMenuItem } from './types';

type NavigationMenuType = {
  mainMenu: MainMenuItem[];
  sidebarMenu: SideMenuItem[];
};

export const navigationMenu: NavigationMenuType = {
  mainMenu: [
    {
      title: 'Documentation',
      href: '/docs'
    },
    {
      title: 'Components',
      href: '/components'
    },
    {
      title: 'Themes',
      href: '/docs/themes'
    },
    {
      title: 'Examples',
      href: '/examples'
    },
    {
      title: 'Blocks',
      href: '/blocks'
    }
  ],
  sidebarMenu: [
    {
      title: 'Components Overview',
      href: '/components/overview',
      items: []
    },
    {
      title: 'General',
      items: [
        {
          title: 'Button',
          href: '/components/button',
          items: []
        },
        {
          title: 'Context Menu',
          href: '/components/context-menu',
          items: []
        }
      ]
    },
    {
      title: 'Layout',
      items: [
        {
          title: 'Divider',
          href: '/components/divider',
          items: []
        }
      ]
    },
    {
      title: 'Navigation',
      items: [
        {
          title: 'Breadcrumb',
          href: '/components/breadcrumb',
          items: []
        },
        {
          title: 'Dropdown Menu',
          href: '/components/dropdown-menu',
          items: []
        },
        {
          title: 'Navigation Menu',
          href: '/components/navigation-menu',
          items: []
        },
        {
          title: 'Pagination',
          href: '/components/pagination',
          items: []
        },
        {
          title: 'Steps',
          href: '/components/steps',
          items: []
        }
      ]
    },
    {
      title: 'Data Entry',
      items: [
        {
          title: 'Checkbox',
          href: '/components/checkbox',
          items: []
        },
        {
          title: 'Form',
          href: '/components/form',
          items: []
        },
        {
          title: 'Input',
          href: '/components/input',
          items: []
        },
        {
          title: 'Radio Group',
          href: '/components/radio-group',
          items: []
        },
        {
          title: 'Select',
          href: '/components/select',
          items: []
        },
        {
          title: 'Slider',
          href: '/components/slider',
          items: []
        },
        {
          title: 'Switch',
          href: '/components/switch',
          items: []
        },
        {
          title: 'Textarea',
          href: '/components/textarea',
          items: []
        }
      ]
    },
    {
      title: 'Data Display',
      items: [
        {
          title: 'Avatar',
          href: '/components/avatar',
          items: []
        },
        {
          title: 'Badge',
          href: '/components/badge',
          items: []
        },
        {
          title: 'Card',
          href: '/components/card',
          items: []
        },
        {
          title: 'Carousel',
          href: '/components/carousel',
          items: []
        },
        {
          title: 'Collapse',
          href: '/components/collapse',
          items: []
        },
        {
          title: 'Popover',
          href: '/components/popover',
          items: []
        },
        {
          title: 'Table',
          href: '/components/table',
          items: []
        },
        {
          title: 'Tabs',
          href: '/components/tabs',
          items: []
        }
      ]
    },
    {
      title: 'Feedback',
      items: [
        {
          title: 'Alert',
          href: '/components/alert',
          items: []
        },
        {
          title: 'Alert Dialog',
          href: '/components/alert-dialog',
          items: []
        },
        {
          title: 'Dialog',
          href: '/components/dialog',
          items: []
        },
        {
          title: 'Drawer',
          href: '/components/drawer',
          items: []
        },
        {
          title: 'Message',
          href: '/components/app/message',
          items: []
        },
        {
          title: 'Progress',
          href: '/components/progress',
          items: []
        },
        {
          title: 'Resizable',
          href: '/components/resizable',
          items: []
        },
        {
          title: 'Skeleton',
          href: '/components/skeleton',
          items: []
        },
        {
          title: 'Spin',
          href: '/components/spin',
          items: []
        },
        {
          title: 'Toast',
          href: '/components/toast',
          items: []
        },
        {
          title: 'Tooltip',
          href: '/components/tooltip',
          items: []
        }
      ]
    }
  ]
};
