// The work items toolbar from the Vitech UI Library. It changes with what the user is doing:
// editing filters shows Save As and Reset, a saved facet shows its name, and Favorite or Mentioned
// views turn off the controls that don't apply. Props: view, filters, onView, onFilters, onSave, onReset.
import Icon from './Icon.jsx';

const VIEWS = ['My Work Items', 'Favorite', 'Mentioned'];
const LOCKED = ['Favorite', 'Mentioned']; // these lists can't be filtered or grouped

function Menu({ label, icon, value, items, onPick, disabled, badge, italic }) {
  return (
    <label className={`v-tb__ctl ${disabled ? 'is-off' : ''}`}>
      <Icon name={icon} size={14} />
      <span className="sr-only">{label}</span>
      <select value={value} onChange={(e) => onPick(e.target.value)} disabled={disabled} className={italic ? 'is-italic' : ''}>
        {items.map((i) => (
          <option key={i}>{i}</option>
        ))}
      </select>
      {badge > 0 && <span className="v-tb__badge" aria-label={`${badge} active`}>{badge}</span>}
    </label>
  );
}

export default function Toolbar({ view, filters, group, sort, saved, onView, onFilters, onGroup, onSort, onSave, onReset }) {
  const locked = LOCKED.includes(view);
  const edited = !locked && !saved && (filters > 0 || group !== 'Group By' || sort !== 'Sort By');
  const name = saved ? 'Saved Facet Name' : edited ? 'Custom' : view;
  const views = [...new Set([name, ...VIEWS])];

  return (
    <div className="v-tb" role="toolbar" aria-label="Work items">
      <span className="v-tb__logo" aria-hidden="true" />
      <button type="button" className="v-tb__icon" aria-label="Menu">
        <Icon name="menu" />
      </button>
      <Menu label="View" icon="list" value={name} items={views} onPick={onView} italic={edited} />
      <Menu label="Filters" icon="filter" value="Filters" items={['Filters']} onPick={() => {}} disabled={locked} badge={locked ? 0 : filters} />
      {!locked && (
        <button type="button" className="v-tb__icon v-tb__add" onClick={onFilters} aria-label="Add a filter">
          +
        </button>
      )}
      <Menu label="Group by" icon="group" value={group} items={['Group By', 'Review', 'Task Type']} onPick={onGroup} disabled={locked} />
      <button type="button" className="v-tb__icon" aria-label="Collapse groups" disabled={locked}>
        <Icon name="collapse" size={14} />
      </button>
      <Menu label="Sort by" icon="sort" value={sort} items={['Sort By', 'Created Date', 'Due Date']} onPick={onSort} />
      <button type="button" className="v-tb__icon" aria-label="Sort direction">
        <Icon name="sortdir" size={14} />
      </button>
      {edited && (
        <>
          <button type="button" className="v-tb__btn" onClick={onSave}>
            <Icon name="save" size={14} /> Save As
          </button>
          <button type="button" className="v-tb__btn" onClick={onReset}>
            <Icon name="reset" size={14} /> Reset
          </button>
        </>
      )}
      <span className="v-tb__spacer" />
      <span className="v-tb__bell" aria-label="2 notifications">
        <Icon name="bell" size={14} /> 2
      </span>
      <span className="v-tb__avatar" aria-hidden="true">MV</span>
    </div>
  );
}
