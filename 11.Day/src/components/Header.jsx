const Header = (props) => {
   let count = props.tasksCount
   console.log(count);
  return (
    <div>
      <div className="header flex w-full justify-around h-12 text-2xl   bg-blue-600 text-white items-center font-bold ">
        <h1>Task Manger</h1> <div className="count">Count: {count} </div>
      </div>
    </div>
  );
};

export default Header;
