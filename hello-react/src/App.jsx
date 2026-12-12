// Import hook useState để lưu "trạng thái" (state) trong component
import { useState } from 'react'
import './App.css'

// Một component con: nhận dữ liệu từ cha qua "props"
function Greeting({ name }) {
  return <h1>Xin chào, {name}! 👋</h1>
}

// Component chính của ứng dụng
function App() {
  // name: giá trị hiện tại; setName: hàm để thay đổi giá trị
  const [name, setName] = useState('React')
  const [count, setCount] = useState(0)

  return (
    <div className="app">
      <Greeting name={name} />

      <p>Nhập tên của bạn:</p>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Tên của bạn"
      />

      <p>Bạn đã bấm nút {count} lần</p>
      <button onClick={() => setCount(count + 1)}>Bấm tôi</button>
    </div>
  )
}

export default App
