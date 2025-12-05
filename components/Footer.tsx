import React from 'react';
import { Leaf, Instagram, Twitter, Facebook } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-black py-16 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start gap-12">
          
          <div>
            <div className="flex items-center gap-2 text-xl font-bold tracking-tighter text-white mb-6">
              <Leaf className="text-trolGreen-500 w-6 h-6" />
              <span>TrolMaster</span>
            </div>
            <p className="text-gray-500 max-w-sm font-light">
              Empowering professional cultivators with precision automation for consistent, maximum yields.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-12">
            <div>
              <h4 className="text-white font-semibold mb-4">Products</h4>
              <ul className="space-y-2 text-sm text-gray-500">
                <li><a href="#" className="hover:text-trolGreen-400 transition-colors">Hydro-X System</a></li>
                <li><a href="#" className="hover:text-trolGreen-400 transition-colors">Aqua-X System</a></li>
                <li><a href="#" className="hover:text-trolGreen-400 transition-colors">ThinkGrow Lighting</a></li>
                <li><a href="#" className="hover:text-trolGreen-400 transition-colors">Aero-Fan</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-sm text-gray-500">
                <li><a href="#" className="hover:text-trolGreen-400 transition-colors">Downloads</a></li>
                <li><a href="#" className="hover:text-trolGreen-400 transition-colors">Knowledge Base</a></li>
                <li><a href="#" className="hover:text-trolGreen-400 transition-colors">Warranty</a></li>
                <li><a href="#" className="hover:text-trolGreen-400 transition-colors">Contact Us</a></li>
              </ul>
            </div>
             <div>
              <h4 className="text-white font-semibold mb-4">Connect</h4>
              <div className="flex gap-4">
                <a href="#" className="text-gray-500 hover:text-white transition-colors"><Instagram size={20} /></a>
                <a href="#" className="text-gray-500 hover:text-white transition-colors"><Twitter size={20} /></a>
                <a href="#" className="text-gray-500 hover:text-white transition-colors"><Facebook size={20} /></a>
              </div>
            </div>
          </div>
        </div>
        
        <div className="mt-16 pt-8 border-t border-white/5 text-center text-xs text-gray-600">
          © {new Date().getFullYear()} TrolMaster Agro Instruments Co., Ltd. All rights reserved.
        </div>
      </div>
    </footer>
  );
};