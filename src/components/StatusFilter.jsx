function StatusFilter(props) {
  return (
    <div class="filtro-status">
      <label for="select-status">Status:</label>
      <select
        id="select-status"
        value={props.status()}
        onChange={(e) => props.onChange(e.target.value)}
      >
        <option value="todos">Todos</option>
        <option value="cursando">Cursando</option>
        <option value="finalizado">Finalizado</option>
      </select>
    </div>
  );
}

export default StatusFilter;