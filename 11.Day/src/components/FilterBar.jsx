

const FilterBar = ({filter,setFilter}) => {
   
    console.log(filter);
  return (
    <div>
  <label htmlFor="Filter">Filter : </label>
  <select name="Filter" id="Filter" value={filter} onChange={(e)=> setFilter(e.target.value)}>
    <option value="all">All</option>
    <option value="active">Active</option>
    <option value="completed">Completed</option>
  </select>
    </div>
  );
};

export default FilterBar;