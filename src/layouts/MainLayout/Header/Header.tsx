import React from 'react'
import {
    AppBar,
    Toolbar,
    Typography,
    Button,
    IconButton,
    Box
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";

interface HeaderProps {
    onMenuClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onMenuClick }) => {
    return (
        <AppBar position='fixed' sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }}>
            <Toolbar>
                <IconButton
                    color='inherit'
                    edge='start'
                    onClick={onMenuClick}
                    sx={{ mr: 2, display: { sm: 'none'} }}
                >
                    <MenuIcon />
                </IconButton>
                <Typography variant='h6' component='div' sx={{ flexGrow: 1 }}>
                    My Application
                </Typography>
                <Box sx={{ display: { xs: 'none', sm: 'flex', gap: 2 } }}>
                    <Button color='inherit' href='/'>Home</Button>
                    <Button color='inherit' href='/about'>About</Button>
                    <Button color='inherit' href='/services'>Services</Button>
                    <Button color='inherit' href='/contact'>Contact</Button>
                </Box>
            </Toolbar>
        </AppBar>
    );
};

export default Header;

