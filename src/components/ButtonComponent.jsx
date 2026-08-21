function ButtonComponent({ texto, onClick }) {
    return (
        <button className="botao-limpar" onClick={onClick}>
            {texto}
        </button>
    );
}

export default ButtonComponent;