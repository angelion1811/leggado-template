import { AiOutlineMessage } from 'react-icons/ai'
export const TopBarNotificationsUsers2 = () => {
  return (
    <div className='flex'>
      <div className="intro-x dropdown relative mr-auto sm:mr-6">
        <div
          className="dropdown-toggle notification--bullet cursor-pointer text-2xl md:text-3xl
          before:w-3 before:h-3 before:-m-1 before:md:w-4 before:md:h-4 before:md:-m-1 before:rounded-full before:absolute before:left-1 before:bg-yellow-500">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="1em"
            height="1em"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="feather feather-bell notification__icon text-white"
          >
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
            <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
          </svg>
        </div>
      </div>
      <div className="intro-x dropdown relative mr-auto sm:mr-6">
        <div
          className="dropdown-toggle notification--bullet cursor-pointer text-2xl md:text-3xl text-white
          before:w-3 before:h-3 before:-m-1 before:md:w-4 before:md:h-4 before:md:-m-1 before:rounded-full before:absolute before:left-1 before:bg-yellow-500">
          <AiOutlineMessage />
        </div>
      </div>
    </div>
  );
};
