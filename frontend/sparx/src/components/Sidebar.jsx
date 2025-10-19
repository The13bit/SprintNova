'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Menu, ChevronRight, Home ,ChartBar} from 'lucide-react';

export default function Sidebar() {
  const [isExpanded, setIsExpanded] = useState(false);
  const [openSubmenu, setOpenSubmenu] = useState(null);

  const menuItems = [
    { title: 'Home', path: '/', icon: Home },
    { title:"Dashboard", path:"/analytics", icon:ChartBar },
    {
      title: 'Data Entry',
      icon: Menu,
      submenu: [
        { title: 'Event Types', path: '/addEventTypes' },
        { title: 'Event Phases', path: '/addEventPhases' },
        { title: 'Event Categories', path: '/addEventCategories' },
        { title: 'Branches', path: '/addBranches' },
        { title: 'Academic Years', path: '/addAcademicYears' },
        { title: 'Main Events', path: '/addMainEvents' },
        { title: 'Organizing Team', path: '/addOrganizingTeamMembers' },
        { title: 'Sub Events', path: '/addSubEvents' },
        { title: 'Winners', path: '/addWinners' },
        { title: 'Event Organizers', path: '/addMainEventOrganizers' },
        { title: 'Add content', path: '/content' },
      ],
    },
  ];

  return (
    <div
      className={`fixed left-0 top-0 h-screen bg-gradient-to-b from-gray-900 to-gray-800 shadow-lg transition-all duration-300 ease-in-out z-50 ${
        isExpanded ? 'w-64' : 'w-20'
      }`}
      onMouseEnter={() => setIsExpanded(true)}
      onMouseLeave={() => {
        setIsExpanded(false);
        setOpenSubmenu(null);
      }}
    >
      {/* Logo/Header */}
      <div className="h-20 flex items-center justify-center border-b border-gray-700">
        <div className="text-white font-bold text-2xl flex items-center gap-2">
          <div className={`w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center text-white font-bold`}>
            XIE
          </div>
          {isExpanded && <span className="transition-opacity duration-200 whitespace-nowrap overflow-hidden text-ellipsis">SPARX</span>}
        </div>
      </div>

      {/* Navigation Items */}
      <nav className="flex-1 overflow-y-auto pt-4">
        <ul className="space-y-2 px-3">
          {menuItems.map((item, idx) => (
            <li key={idx} className="relative group">
              {item.submenu ? (
                // Submenu Item
                <div
                  onMouseEnter={() => isExpanded && setOpenSubmenu(idx)}
                  onMouseLeave={() => isExpanded && setOpenSubmenu(null)}
                >
                  <button
                    onClick={() => setOpenSubmenu(openSubmenu === idx ? null : idx)}
                    className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-gray-300 hover:bg-gray-700 hover:text-white transition-colors duration-200"
                  >
                    <item.icon size={20} className="flex-shrink-0" />
                    {isExpanded && (
                      <>
                        <span className="flex-1 text-left font-medium">{item.title}</span>
                        <ChevronRight
                          size={16}
                          className={`transition-transform duration-200 ${
                            openSubmenu === idx ? 'rotate-90' : ''
                          }`}
                        />
                      </>
                    )}
                  </button>

                  {/* Submenu */}
                  {(isExpanded || true) && (
                    <ul
                      className={`transition-all duration-200 overflow-hidden ${
                        openSubmenu === idx ? 'max-h-200' : 'max-h-0'
                      } ${isExpanded ? 'space-y-1 bg-gray-800 rounded-lg mt-1 p-2' : ''}`}
                    >
                      {item.submenu.map((subitem, subidx) => (
                        <li key={subidx}>
                          <Link
                            href={subitem.path}
                            className={`flex items-center gap-3 px-4 py-2 rounded-lg text-gray-400 hover:bg-blue-600 hover:text-white transition-colors duration-200 ${
                              !isExpanded ? 'hidden' : ''
                            }`}
                          >
                            <span className="w-1 h-1 bg-gray-500 rounded-full"></span>
                            <span className="text-sm">{subitem.title}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ) : (
                // Single Item
                <Link
                  href={item.path}
                  className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-300 hover:bg-gray-700 hover:text-white transition-colors duration-200"
                >
                  <item.icon size={20} className="flex-shrink-0" />
                  {isExpanded && <span className="font-medium">{item.title}</span>}
                </Link>
              )}
            </li>
          ))}
        </ul>
      </nav>

      {/* Footer */}
      <div className="h-20 border-t border-gray-700 flex items-center justify-center">
        <div className={`text-gray-500 text-xs text-center ${isExpanded ? 'px-3' : 'px-2'}`}>
          {isExpanded ? (
            <p className="text-gray-400">© 2024 SprintNova</p>
          ) : (
            <div className="w-6 h-6 bg-gray-700 rounded flex items-center justify-center text-xs">
              ©
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
