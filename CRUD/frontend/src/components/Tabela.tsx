import { IconEdit, IconTrash } from "@tabler/icons-react";

type Coluna = {
  chave: string;
  label: string;
};

type Props = {
  colunas: Coluna[];
  dados: Record<string, any>[];
  onEditar?: (item: Record<string, any>) => void;
  onDeletar?: (item: Record<string, any>) => void;
};

function Tabela({ colunas, dados, onEditar, onDeletar }: Props) {
  return (
    <div className="tabela-container">
      <table className="tabela">
        <thead>
          <tr>
            {colunas.map((col) => (
              <th key={col.chave}>{col.label}</th>
            ))}
            {(onEditar || onDeletar) && <th>Ações</th>}
          </tr>
        </thead>
        <tbody>
          {dados.length === 0 ? (
            <tr>
              <td colSpan={colunas.length + 1} className="tabela-vazia">
                Nenhum registro encontrado
              </td>
            </tr>
          ) : (
            dados.map((item) => (
              <tr key={item.id}>
                {colunas.map((col) => (
                  <td key={col.chave}>
                    {col.chave === "bandeira" ? (
                      <img
                        src={item[col.chave]}
                        alt={`Bandeira de ${item.nome}`}
                        style={{ width: "32px", height: "20px", objectFit: "cover", borderRadius: "2px" }}
                      />
                    ) : (
                      item[col.chave]
                    )}
                  </td>
                ))}
                {(onEditar || onDeletar) && (
                  <td>
                    <div className="card-acoes">
                      {onEditar && (
                        <button className="btn-editar" onClick={() => onEditar(item)}>
                          <IconEdit size={16} />
                        </button>
                      )}
                      {onDeletar && (
                        <button className="btn-deletar" onClick={() => onDeletar(item)}>
                          <IconTrash size={16} />
                        </button>
                      )}
                    </div>
                  </td>
                )}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default Tabela;