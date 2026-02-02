import React from 'react'
import { Link } from 'react-router-dom';

const SubMenu = ({ name, icon, HeroIcons, Children }) => {

    const GenerateIcon = () => {
        const IconComponent = HeroIcons[icon];
        return IconComponent ? <IconComponent className={`w-5 h-5 text-white group-hover:text-black`} /> : null;
    };

    return (
        <li className='my-1'>
            <details close>
                <summary className="group flex items-center justify-between gap-2 hover:bg-white active:bg-white hover:text-black border-yellow-500">
                    <div className="flex gap-x-1 items-center">
                        <GenerateIcon />
                        <span className='text-[12px]'>{name}</span>
                    </div>
                </summary>
                {/* Tambahkan border di ul ini */}
                <ul className="border-l-[1px] border-yellow-500 gap-y-2">
                    {Children}
                </ul>
            </details>
        </li>
    )
}

export default SubMenu
