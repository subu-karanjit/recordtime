import { Link } from "react-router-dom";
import { IoIosMenu } from "react-icons/io";
import { AiOutlineClose } from "react-icons/ai";
type NavItem = {
  label: string;
  link?: string;
  children?: NavItem[];
};

const navItems: NavItem[] = [
  { label: "Home", link: "/" },
  { label: "About Us", link: "/AboutUs" },
  {
    label: "Features",
    link: "/",
    children: [
      { label: "Digital Docketing", link: "/Digital" },
      { label: "Pre-Start-Checklist", link: "/PreStart" },
      { label: "Custom Invoicing", link: "/CustomInvoice" },
      { label: "Staff Time Tracking", link: "/StaffTime" },
      { label: "Job Scheduling", link: "/JobSchedule" },
      { label: "Job Management", link: "/JobManagement " },
      { label: "Remote Approval", link: "/RemoteApproval" },
      {
        label: "Plant Management",
        link: "/plant-and-equipment-management-software",
      },
    ],
  },
  {
    label: "Who We Serve",
    link: "/",
    children: [
      { label: "Heavy Civil", link: "/HeavyCivil" },
      { label: "Cleaning Business", link: "/CleaningBusiness" },
      { label: "Concrete", link: "/digital-docketing-app-for-concreting" },
      {
        label: "Crane and Rigging",
        link: "/crane-and-rigging-contractor-software",
      },
      { label: "Delivery Business", link: "/proof-of-delivery-app" },
      {
        label: "Electrical Conractor",
        link: "/electrical-contractor-software",
      },
      {
        label: "Excavation and Earthmoving",
        link: "/excavation-and-earthmoving-contractor-software",
      },
      { label: "Plumbing Business", link: "/plumbing-contractor-software" },
      { label: "Geotechnical Engineer", link: "/geotechnical-engineer-app" },
    ],
  },

  { label: "Pricing", link: "/pricing" },
  { label: "Blog", link: "/blog" },
  { label: "Contact", link: "/Contacts" },
];

const Navbar = () => {
  return (
    <header className="bg-white  fixed w-full top-0 py-5 z-10">
      <div className="relative flex items-center z-0">
        <div className="container flex w-full justify-between px-4 py-2  text-sm z-10 bg-white top-0 sticky left-0 right-0">
          <section className="md:flex items-center gap-10 text-xl hidden ">
            <MobileNav />
            <img
              src="recordtime.png"
              alt=""
              className="h-12 w-auto cursor-pointer"
            />

            {navItems.map((d, i) => (
              <div key={i} className=" relative group ">
                <Link to={d.link || "/"} className="px-2 py-3 block">
                  <p className="flex items-center gap-2 text-neutral-600 hover:text-blue-700 cursor-pointer ">
                    {d.label}
                  </p>
                </Link>

                {/* Dropdown */}
                {d.children && (
                  <div className="absolute left-0 top-12 hidden w-80 flex-col gap-1 rounded-lg bg-white py-3  shadow-md group-hover:flex text-left">
                    {d.children.map((child, idx) => (
                      <Link
                        key={idx}
                        to={child.link || "#"}
                        className="px-4 py-2 text-neutral-600 hover:bg-neutral-100"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </section>

          <section className="md:flex items-center gap-8 text-xl hidden ">
            <button className="text-black hover:text-black font-bold sm:hover:border-b cursor-pointer">
              Sign In
            </button>
            <button className="rounded-xl border-2 border-neutral-400 px-4 py-2 text-white transition  hover:text-black/90 bg-blue-400 cursor-pointer">
              Get Started
            </button>
          </section>
          <IoIosMenu className="cursor-pointer text-4xl md:hidden" />
        </div>
      </div>
    </header>
  );
};

function MobileNav() {
  return (
    <div className="fixed left-0 top-0 flex h-full min-h-screen w-full justify-end bg-black/60 md:hidden max-h-screen">
      <div className="h-full w-[65%] bg-white px-4 py-4 ">
        <section className="flex justify-end">
          <AiOutlineClose className="cursor-pointer text-4xl" />
          {navItems.map((d, i) => (
            <div key={i} className=" relative group ">
              <Link to={d.link || "/"} className="px-2 py-3 block">
                <p className="flex items-center gap-2 text-neutral-600 hover:text-blue-700 cursor-pointer">
                  {d.label}
                </p>
              </Link>

              {/* Dropdown */}
              {d.children && (
                <div className="absolute left-0  top-12 hidden w-80 flex-col gap-1 rounded-lg bg-white py-3  shadow-md group-hover:flex text-left">
                  {d.children.map((child, idx) => (
                    <Link
                      key={idx}
                      to={child.link || "#"}
                      className="px-4 py-2 text-neutral-600 hover:bg-neutral-100"
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </section>
      </div>
    </div>
  );
}

export default Navbar;
