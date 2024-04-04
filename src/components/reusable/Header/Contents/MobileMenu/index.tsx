import React from 'react';

import Icons from '@components/reusable/Icons';

const MobileMenu = () => {
  return (
    <button className="text-base hover:bg-transparent focus-visible:bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 md:hidden">
      <Icons type="hamburger-menu" className="h-5 w-5" />
    </button>
  );
};

export default MobileMenu;
