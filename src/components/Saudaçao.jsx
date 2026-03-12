import React from 'react'

export default function Saudaçao(props) {
    return (
        <div>
            {
                props.logado
                    ? <p>Usurário logado</p>
                    : <p>Faça login para acessar o conteúdo</p>}

        </div>
    )
}

