function CourseCard(props) {
    const curso = () => props.curso ?? {};
  
    return (
      <button class="btn-curso" type="button" onClick={props.onClick}>
        {curso().icone && <img src={curso().icone} alt={curso().nome} />}
        <span>{curso().nome}</span>
      </button>
    );
  }
  
  export default CourseCard;