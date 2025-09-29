import React, { useState } from 'react';
import Link from './Link';
import { Menu, X } from 'lucide-react';

  const navigationdata = [
  {
    "id": 1,
    "name": "Home",
    "path": "/home"
  },
  {
    "id": 2,
    "name": "About Us",
    "path": "/about"
  },
  {
    "id": 3,
    "name": "Services",
    "path": "/services"
  },
  {
    "id": 4,
    "name": "Blog",                                
    "path": "/blog"
  },
  {
    "id": 5,
    "name": "Contact",
    "path": "/contact"
  }
]


 
const Navbar = () => {
  
  // menu items state
  const [open , setOpen] =useState(false)

  const links = navigationdata.map(route => <Link key= {route.id} route = {route}></Link>)

  

  return (
  <nav className='flex justify-between items-center mx-10 mt-4 text-black'>
     <span className='flex' onClick={()=>{setOpen(!open)}}>

      {
      open? <X className='md:hidden'></X>:<Menu className='md:hidden'></Menu>
      }

      {/* ata upor theka  nisa dekate absolute dita hoi */}
      <ul className={`md:hidden absolute duration-1000 ${open?'top-8': '-top-40'} bg-amber-200 text-black`}>
        {links}
      </ul>


     <h3 className='ml-4'>My Navbar</h3>
     </span>
     <ul className='md:flex hidden'>
      {
      links
     }

     </ul>


     {/* step-2 navbar create */}
     {/* <ul className='flex'>
      {
          navigationdata.map( route => <li className='mr-10'>
            <a href="{route.path}">{route.name}</a>
            </li>)
      }
     </ul> */}
  

  {/* step 1 navvar create */}
    {/* <ul >
      <li className='mr-10'><a href="">Home</a></li>
      <li className='mr-10'><a href="">About</a></li>
      <li className='mr-10'><a href="">Blog</a></li>
    </ul> */}

    <button>Sign In</button>
  </nav>
  );
};

export default Navbar;