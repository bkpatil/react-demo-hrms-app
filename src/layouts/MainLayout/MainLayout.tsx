import React, { useState } from 'react';
import type { ReactNode } from "react";
import { Box, Toolbar } from '@mui/material';
import Sidebar from './Sidebar/Sidebar';
import Header from './Header/Header';

interface LayoutProps {
    children: ReactNode
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
    const [mobileOpen, setMobileOpen] = useState(false);

    const handleDrawerToggle = () => {
        setMobileOpen(!mobileOpen);
    }

    return (
        <Box
            sx={{ display: 'flex' }}>
            <Header onMenuClick={handleDrawerToggle}></Header>
            <Sidebar open={mobileOpen} onClose={handleDrawerToggle}></Sidebar>

            <Box
                component='main'
                sx={{
                    flexGrow: 1,
                    p: 3,
                    width: { sm: `calc(100% - 240px)` },
                }}
            >
                <Toolbar />
                {children}
            </Box>
        </Box>
    )
}

export default Layout;