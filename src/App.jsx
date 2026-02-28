import ImageViewer from "./components/ImageViewer";

function App() {
  const images = [
    "https://picsum.photos/id/1018/1000/600",
    "https://picsum.photos/id/1015/1000/600",
    "https://picsum.photos/id/1019/1000/600",
    "https://picsum.photos/id/1020/1000/600",
    "https://picsum.photos/id/1024/1000/600",
    "https://picsum.photos/id/1025/1000/600",
     "https://picsum.photos/id/1018/1000/600",
    "https://picsum.photos/id/1015/1000/600",
    "https://picsum.photos/id/1019/1000/600",
    "https://picsum.photos/id/1020/1000/600",
    "https://picsum.photos/id/1024/1000/600",
    "https://picsum.photos/id/1025/1000/600"
  ];

  return <ImageViewer images={images} />;
}

export default App;