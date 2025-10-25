
function List(props) {
    const passed_list = props.items;

    const listItems = passed_list.map(ele => <li key={ele.id}>
                                            {ele.name}: &nbsp;
                                            {ele.calories}</li>);

    return (
        <>
            <h3>{props.category}</h3>
            <ul>{listItems}</ul>
        </>
    );
}

export default List