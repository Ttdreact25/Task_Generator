/**
 * Development Tool Component
 * Allows testing admin functionality in development mode
 * Remove or disable this in production
 */

import React, { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { isAdmin, setAdminRole } from "../utils/roleUtils";

const DevTools = () => {
  const { user } = useAuth();
  const [show, setShow] = useState(false);
  const [adminEnabled, setAdminEnabled] = useState(false);

  useEffect(() => {
    if (user) {
      setAdminEnabled(isAdmin(user));
    }
  }, [user]);

  // Only show in development
  if (process.env.NODE_ENV !== "development") {
    return null;
  }

  const toggleAdmin = () => {
    if (user) {
      const newValue = !adminEnabled;
      setAdminRole(user.username, newValue);
      setAdminEnabled(newValue);
    }
  };

  return (
    <>
      {/* Dev Tools Toggle Button */}
      <button
        onClick={() => setShow(!show)}
        className="fixed bottom-4 right-4 w-12 h-12 bg-gray-800 text-white rounded-full flex items-center justify-center shadow-lg hover:bg-gray-900 z-40"
        title="Toggle dev tools"
        type="button"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"
          />
        </svg>
      </button>

      {/* Dev Tools Panel */}
      {show && (
        <div className="fixed bottom-20 right-4 bg-gray-900 border border-gray-700 rounded-lg p-4 shadow-xl z-40 w-64">
          <div className="text-white">
            <h3 className="font-bold text-lg mb-3">Development Tools</h3>
            
            <div className="space-y-3">
              {/* User Info */}
              <div className="bg-gray-800 rounded p-2 text-sm">
                <p className="text-gray-400">Current User:</p>
                <p className="font-mono text-blue-300">{user?.username}</p>
              </div>

              {/* Current Role */}
              <div className="bg-gray-800 rounded p-2 text-sm">
                <p className="text-gray-400">Current Role:</p>
                <p className="font-mono">
                  <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${
                    adminEnabled 
                      ? "bg-purple-900 text-purple-200" 
                      : "bg-blue-900 text-blue-200"
                  }`}>
                    {adminEnabled ? "ADMIN" : "USER"}
                  </span>
                </p>
              </div>

              {/* Admin Toggle */}
              <div className="bg-gray-800 rounded p-2">
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={adminEnabled}
                    onChange={toggleAdmin}
                    className="w-4 h-4"
                  />
                  <span className="text-sm">
                    Enable Admin Mode
                  </span>
                </label>
                {adminEnabled && (
                  <p className="text-xs text-yellow-400 mt-1">⚠️ Admin mode active</p>
                )}
              </div>

              {/* Info */}
              <p className="text-xs text-gray-500 mt-4 border-t border-gray-700 pt-2">
                Development-only tools. Remove in production.
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default DevTools;
