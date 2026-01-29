import React from 'react'
import {sidebarLinks} from '../data/sidebarLinks';
import { Link } from 'react-router-dom';

export const Sidebar = () => {
  return (
    <aside>
    {   
        sidebarLinks.map((item) => (            
            <Link 
              to = {item.path} 
              key = {item.path}>
              <item.icon />
              <span>{item.name}</span>
            </Link>
        ))
    }
    </aside>
  )
}
