import { Home, Restaurant, Settings } from '@mui/icons-material';

interface MenuItem {
	text: string;
	icon: React.ReactNode;
	path: string;
}

export const menuItems: MenuItem[] = [
	{
		text: 'Home',
		icon: <Home />,
		path: '/home',
	},
	{
		text: 'Test',
		icon: <Restaurant />,
		path: '/test',
	},
];

export const bottomMenuItems: MenuItem[] = [
	{
		text: 'Settings',
		icon: <Settings />,
		path: '/settings',
	},
];
