const Nav = ({ openCreate, goBack, openProfile }) => {
  return (
    <div className="absolute flex lg:flex-col text-4xl bottom-0 lg:left-0  justify-evenly w-full flex-row p-6 gap-4 z-[1000]">
      <i className="ri-home-6-line" onClick={goBack}></i>
      <i className="ri-add-large-fill" onClick={openCreate}></i>
      <i className="ri-book-shelf-line" onClick={openProfile}></i>
    </div>
  );
};

export default Nav;
