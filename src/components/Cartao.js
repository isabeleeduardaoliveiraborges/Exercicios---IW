import styles from './cartao_module.css'
 function Cartao(props) {
    return(
        <div>
            <img src={props.foto} alt={props.nome} />
            <h2>Nome {props.nome}</h2>
            <h3>Profissao {props.profi}</h3>
            <h4>Descricao {props.descricao}</h4>
        </div>
    )
    
}

export default Cartao