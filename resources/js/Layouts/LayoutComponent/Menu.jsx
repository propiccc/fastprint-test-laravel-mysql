import React from 'react'
import { Link } from 'react-router-dom';
import { useAuth } from '../../Contexts/AuthContext';


const Menu = ({ name, icon, path, HeroIcons, MenuPermission }) => {

    const { checkPerm } = useAuth();
    const GenerateIcon = () => {
        const IconComponent = HeroIcons[icon];
        return IconComponent ? <IconComponent className={`w-5 h-5 ${path == window.location.pathname ? 'text-black' : "text-white group-hover:text-black"}`} /> : null;
    };


    const hasPermission = checkPerm(MenuPermission);
    if (!hasPermission) {
        return null; // Don't render the menu item if permission is not granted
    }

    return (
        <>
            <li className={`group ${path == window.location.pathname ? 'bg-white text-black' : "bg-transparent"} hover:bg-white active:bg-white hover:text-black rounded-sm my-1`}>
                <Link to={path} className="flex items-center justify-between gap-1">
                    <div className="flex items-center gap-x-2">
                        <GenerateIcon />
                        <span className='text-[11px]'>{name}</span>
                    </div>
                </Link>
            </li>
        </>
    )
}

export default Menu
