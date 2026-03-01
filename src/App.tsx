import { useState } from "react";
import { RichTextEditor } from "../lib/RichTextEditor";
import "../lib/styles.css";

function App() {
  const [content, setContent] = useState("<p>ابدأ الكتابة هنا...</p>");
  const [showPreview, setShowPreview] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <h1 className="text-4xl font-bold text-slate-800 mb-8 text-center">
          محرر النصوص المتقدم
        </h1>

        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <div className="flex gap-3 mb-6">
            <button
              onClick={() => setShowPreview(!showPreview)}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
            >
              {showPreview ? "عرض المحرر" : "معاينة"}
            </button>
            <div className="ml-auto text-slate-600">
              الأحرف: {content.replace(/<[^>]*>/g, "").length}
            </div>
          </div>

          {!showPreview ? (
            <RichTextEditor
              value={content}
              onChange={setContent}
              placeholder="ابدأ الكتابة..."
              minHeight="500px"
              maxHeight="800px"
              allowImages={true}
              allowVideos={false}
            />
          ) : (
            <div
              className="border-2 border-slate-200 rounded-lg p-6 min-h-[500px]"
              dangerouslySetInnerHTML={{ __html: content }}
            />
          )}
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-2xl font-bold text-slate-800 mb-4">المميزات</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="p-4 bg-slate-50 rounded">
              <h3 className="font-semibold mb-2">تنسيق النصوص</h3>
              <p className="text-sm text-slate-600">غامق، مائل، تحتية، شطب</p>
            </div>
            <div className="p-4 bg-slate-50 rounded">
              <h3 className="font-semibold mb-2">العناوين</h3>
              <p className="text-sm text-slate-600">H1 إلى H6</p>
            </div>
            <div className="p-4 bg-slate-50 rounded">
              <h3 className="font-semibold mb-2">حجم الخط</h3>
              <p className="text-sm text-slate-600">10px إلى 48px</p>
            </div>
            <div className="p-4 bg-slate-50 rounded">
              <h3 className="font-semibold mb-2">الألوان</h3>
              <p className="text-sm text-slate-600">منتقيات الألوان</p>
            </div>
            <div className="p-4 bg-slate-50 rounded">
              <h3 className="font-semibold mb-2">المحاذاة</h3>
              <p className="text-sm text-slate-600">يسار، وسط، يمين، توزيع</p>
            </div>
            <div className="p-4 bg-slate-50 rounded">
              <h3 className="font-semibold mb-2">القوائم</h3>
              <p className="text-sm text-slate-600">نقطية وأرقام</p>
            </div>
            <div className="p-4 bg-slate-50 rounded">
              <h3 className="font-semibold mb-2">الصور</h3>
              <p className="text-sm text-slate-600">رفع الصور</p>
            </div>
            <div className="p-4 bg-slate-50 rounded">
              <h3 className="font-semibold mb-2">الفيديوهات</h3>
              <p className="text-sm text-slate-600">رفع الفيديوهات</p>
            </div>
            <div className="p-4 bg-slate-50 rounded">
              <h3 className="font-semibold mb-2">TypeScript</h3>
              <p className="text-sm text-slate-600">دعم كامل</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
