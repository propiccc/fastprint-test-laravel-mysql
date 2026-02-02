import React from 'react'
import {
    HomeIcon,
    DocumentTextIcon,
    BookOpenIcon,
    Squares2X2Icon,
    ChevronDownIcon,
} from '@heroicons/react/24/outline';
import { Link } from 'react-router-dom';
import * as HeroIcons from '@heroicons/react/24/solid'
import Menu from '../LayoutComponent/Menu';
import SubMenu from '../LayoutComponent/SubMenu';


const RenderMenu = ({ item }) => {

    if (item.children && item.children.length > 0) {
        return (
            <SubMenu
                key={item.id}
                name={item.name}
                icon={item.icon}
                HeroIcons={HeroIcons}
                Children={
                    <>
                        {item.children.map((child) => (
                            <RenderMenu key={child.id} item={child} />
                        ))}
                    </>
                }
            />
        );
    }

    return (
        <Menu
            key={item.id}
            name={item.name}
            icon={item.icon}
            path={item.path}
            HeroIcons={HeroIcons}
            MenuPermission={item.can}
        />
    );
};

const Sidebar = ({ menuData }) => (
    <div className="h-[calc(100vh-64px)] w-72 bg-[#101453] shadow-lg py-4 px-2 flex flex-col">
        <ul className="menu w-full bg-[#101453] text-white p-0">
            {menuData?.map((item) => (
                <RenderMenu key={item.id} item={item} />
            ))}
        </ul>
    </div>
);



export default Sidebar
