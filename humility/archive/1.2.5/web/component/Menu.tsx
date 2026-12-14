import { close_menu, use_store } from 'web/store'

export function Menu() {
  let menu = use_store((state) => state.menu)
  if (!menu) return null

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
        {menu.items.map((item, index) => (
          <button
            className="menu_item link"
            key={index}
            onClick={() => {
              close_menu()
              item.run()
            }}
          >
            {item.label}
          </button>
        ))}
      </div>
    </>
  )
}
