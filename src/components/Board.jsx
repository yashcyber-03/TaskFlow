const columns = [['Pending', 'To Do', '#94a3b8'], ['In Progress', 'In Progress', '#3b82f6'], ['Completed', 'Completed', '#22c55e']];
const tag = { High: ['#fee2e2', '#b91c1c'], Medium: ['#fef3c7', '#92400e'], Low: ['#dcfce7', '#166534'] };
export default function Board({ tasks, save, onEdit, remove }) {
  const move = (id, status) => { const t = tasks.find(x => x._id === id); if (t && t.status !== status) save({ ...t, status }); };
  return <div className="grid gap-3 md:grid-cols-3">{columns.map(([status, label, color]) => {
    const list = tasks.filter(t => t.status === status);
    return <section key={status} onDragOver={e => e.preventDefault()} onDrop={e => move(e.dataTransfer.getData('text/plain'), status)} className="min-h-40 space-y-3 rounded-2xl border border-line bg-bg p-3">
      <h3 className="flex items-center gap-2 rounded-xl border border-line bg-card px-3 py-2 text-sm font-medium"><span className="size-2 rounded-full" style={{ background: color }} />{label}<span className="ml-auto text-muted">{list.length}</span></h3>
      {list.map(t => <article key={t._id} draggable onDragStart={e => e.dataTransfer.setData('text/plain', t._id)} className="cursor-grab rounded-xl border border-line bg-card p-3 shadow-sm transition hover:shadow-md">
        <span className="rounded-full px-2 py-1 text-xs font-medium" style={{ background: tag[t.priority][0], color: tag[t.priority][1] }}>{t.priority}</span>
        <h4 className="mt-2 break-words font-bold">{t.title}</h4>
        {t.description && <p className="break-words text-sm text-muted">{t.description}</p>}
        <p className="mt-2 text-xs text-muted">{t.category}, due {t.dueDate}</p>
        <div className="mt-2 flex items-center gap-3 border-t border-line pt-2">
          <select aria-label="Move task" value={t.status} onChange={e => move(t._id, e.target.value)} className="mr-auto rounded-md bg-card text-xs text-muted">{columns.map(c => <option key={c[0]} value={c[0]}>{c[1]}</option>)}</select>
          <button className="link" onClick={() => onEdit(t)}>Edit</button><button className="link" onClick={() => remove(t)}>Delete</button>
        </div>
      </article>)}
      {!list.length && <p className="py-4 text-center text-sm text-muted">Drop tasks here</p>}
    </section>;
  })}</div>;
}
