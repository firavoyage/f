import { close_menu, use_store, type menu_item } from 'web/store'
import { Icon } from 'web/component/Icon'

export function Menu() {
  let menu = use_store((state) => state.menu)
  if (!menu) return null

  function run_item(item: menu_item) {
    close_menu()
    item.run?.()
  }

  return (
    <>
      <div
        className="menu_backdrop"
        onClick={close_menu}
        onContextMenu={(event) => {
          event.preventDefault()
          close_menu()
        }}
      />
      <div className="menu" style={{ left: menu.x, top: menu.y }}>
        {menu.items.map((item, index) =>
          item.children?.length ? (
            <div className="menu_group" key={index}>
              <div className="menu_item menu_item_parent link">
                <span>{item.label}</span>
                <Icon name="chevron-right" />
              </div>
              <div className="menu_submenu">
                {item.children.map((child, child_index) => (
                  <button className="menu_item link" key={child_index} onClick={() => run_item(child)}>
                    {child.icon && <Icon name={child.icon} />}
                    <span>{child.label}</span>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <button className="menu_item link" key={index} onClick={() => run_item(item)}>
              {item.icon && <Icon name={item.icon} />}
              <span>{item.label}</span>
            </button>
          ),
        )}
      </div>
    </>
  )
}
