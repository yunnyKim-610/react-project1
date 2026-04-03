

const Viewer =({count}) => {
    return(
        <div style={{color: 'black'}}>
            <div>
             <h2> 현재 카운트: </h2>
            </div>
             <h1> {count} </h1>
        </div>
    );
};
export default Viewer;