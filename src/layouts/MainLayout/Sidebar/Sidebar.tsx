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
import GridViewOutlinedIcon from '@mui/icons-material/GridViewOutlined';
import GroupsOutlinedIcon from '@mui/icons-material/GroupsOutlined';
import FormatListBulletedOutlinedIcon from '@mui/icons-material/FormatListBulletedOutlined';
import HolidayVillageOutlinedIcon from '@mui/icons-material/HolidayVillageOutlined';
import PaidOutlinedIcon from '@mui/icons-material/PaidOutlined';
import RoomServiceOutlinedIcon from '@mui/icons-material/RoomServiceOutlined';
import SendOutlinedIcon from '@mui/icons-material/SendOutlined';
import NotificationsOutlinedIcon from '@mui/icons-material/NotificationsOutlined';
import SettingsOutlinedIcon from '@mui/icons-material/SettingsOutlined';
interface SidebarProps {
    open: boolean;
    onClose: () => void;
}

const drawerWidth = 240;

const Sidebar: React.FC<SidebarProps> = ({ open, onClose }) => {
    const menuItems = [
        { text: 'Dahboard', icon: <GridViewOutlinedIcon />, link: '/dashboard' },
        { text: 'Employees', icon: <GroupsOutlinedIcon />, link: '/employees' },
        { text: 'Attendance', icon: <FormatListBulletedOutlinedIcon />, link: '/attendance' },
        { text: 'Leave', icon: <HolidayVillageOutlinedIcon />, link: '/leave' },
        { text: 'Payroll', icon: <PaidOutlinedIcon />, link: '/payroll' },
        { text: 'Recruitment', icon: <RoomServiceOutlinedIcon />, link: '/recruitment' },
        { text: 'Chat', icon: <SendOutlinedIcon />, link: '/chat' },
        { text: 'Notifications', icon: <NotificationsOutlinedIcon />, link: '/notifications' },
        { text: 'Settings', icon: <SettingsOutlinedIcon />, link: '/settings' },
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