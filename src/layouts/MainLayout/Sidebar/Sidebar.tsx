import React from 'react'
import {
    Drawer,
    List,
    ListItem,
    ListItemButton,
    ListItemIcon,
    ListItemText,
    Toolbar,
    Divider,
    Box
} from '@mui/material';
import DashboardIcon from '@mui/icons-material/Dashboard';
import PersonIcon from '@mui/icons-material/Person';
import SettingsIcon from '@mui/icons-material/Settings';
import AssessmentIcon from '@mui/icons-material/Assessment';

interface SidebarProps {
    open: boolean;
    onClose: () => void;
}

const drawerWidth = 240;

const Sidebar: React.FC<SidebarProps> = ({ open, onClose }) => {
    const menuItems = [
        { text: 'Dahboard', icon: <DashboardIcon />, link: '/dashboard' },
        { text: 'Employees', icon: <DashboardIcon />, link: '/employees' },
        { text: 'Attendance', icon: <DashboardIcon />, link: '/attendance' },
        { text: 'Leave', icon: <DashboardIcon />, link: '/leave' },
        { text: 'Payroll', icon: <DashboardIcon />, link: '/payroll' },
        { text: 'Recruitment', icon: <DashboardIcon />, link: '/recruitment' },
        { text: 'Chat', icon: <DashboardIcon />, link: '/chat' },
        { text: 'Notifications', icon: <DashboardIcon />, link: '/notifications' },
        { text: 'Settings', icon: <DashboardIcon />, link: '/settings' },
    ];

    const drawer = (
        <Box>
            <Toolbar />
            <Divider />
            <List>
                {menuItems.map((item) => (
                    <ListItem key={item.text} disablePadding>
                        <ListItemButton component="a" href={item.link}>
                            <ListItemIcon>{item.icon}</ListItemIcon>
                            <ListItemText primary={item.text} />
                        </ListItemButton>
                    </ListItem>
                ))}
            </List>
        </Box>
    )

    return (
        <>
            {/* mobile drawer */}
            <Drawer
                variant="temporary"
                open={open}
                onClose={onClose}
                ModalProps={{
                    keepMounted: true, // Better mobile performance
                }}
                sx={{
                    display: { xs: 'block', sm: 'none' },
                    '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth },
                }}
            >
                {drawer}
            </Drawer>

            {/* Desktop drawer */}
            <Drawer
                variant='permanent'
                sx={{
                    display: { xs: 'none', sm: 'block' },
                    width: drawerWidth,
                    flexShrink: 0,
                    '& .MultiDrawer-paper': {
                        width: drawerWidth,
                        boxSizing: 'border-box'
                    },
                }}
                open
            >
                {drawer}
            </Drawer>
        </>
    )
}

export default Sidebar;