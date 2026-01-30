import { useState, useRef, useEffect } from "react";
import Container from "../components/Container";

// 上传服务器地址
const UPLOAD_SERVER = "http://localhost:3001";

export default function Admin() {
  const [password, setPassword] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [gqImage, setGqImage] = useState<string | null>(
    localStorage.getItem("gq-image")
  );
  const [gpwImage, setGpwImage] = useState<string | null>(
    localStorage.getItem("gpw-image")
  );
  const [teacherPhoto, setTeacherPhoto] = useState<string | null>(
    localStorage.getItem("teacher-photo")
  );
  const [uploading, setUploading] = useState(false);
  
  // 大视频上传状态
  const [serverVideo, setServerVideo] = useState<{ exists: boolean; sizeText?: string } | null>(null);
  const [videoUploading, setVideoUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [serverOnline, setServerOnline] = useState(false);

  const gqInputRef = useRef<HTMLInputElement>(null);
  const gpwInputRef = useRef<HTMLInputElement>(null);
  const videoInputRef = useRef<HTMLInputElement>(null);
  const teacherInputRef = useRef<HTMLInputElement>(null);

  // 检查上传服务器状态
  useEffect(() => {
    checkServerStatus();
  }, []);

  const checkServerStatus = async () => {
    try {
      const res = await fetch(`${UPLOAD_SERVER}/check/video`);
      if (res.ok) {
        setServerOnline(true);
        const data = await res.json();
        setServerVideo(data);
      }
    } catch {
      setServerOnline(false);
      setServerVideo(null);
    }
  };

  // 简单的密码验证
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === "gqadmin2026") {
      setIsAuthenticated(true);
    } else {
      alert("密码错误！");
    }
  };

  // 图片上传（localStorage）
  const handleImageUpload = async (
    file: File,
    type: "gq" | "gpw" | "teacher"
  ) => {
    setUploading(true);
    
    try {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        
        if (type === "gq") {
          localStorage.setItem("gq-image", base64String);
          setGqImage(base64String);
        } else if (type === "gpw") {
          localStorage.setItem("gpw-image", base64String);
          setGpwImage(base64String);
        } else if (type === "teacher") {
          localStorage.setItem("teacher-photo", base64String);
          setTeacherPhoto(base64String);
        }
        
        setUploading(false);
        alert(`${type.toUpperCase()} 图片上传成功！`);
      };
      
      reader.readAsDataURL(file);
    } catch (error) {
      console.error("上传失败:", error);
      alert("上传失败，请重试");
      setUploading(false);
    }
  };

  // 大视频上传（服务器）
  const handleVideoUpload = async (file: File) => {
    if (!serverOnline) {
      alert("上传服务器未启动！请先运行：node server.js");
      return;
    }

    setVideoUploading(true);
    setUploadProgress(0);

    try {
      const formData = new FormData();
      formData.append("video", file);

      const xhr = new XMLHttpRequest();
      
      xhr.upload.onprogress = (e) => {
        if (e.lengthComputable) {
          const percent = Math.round((e.loaded / e.total) * 100);
          setUploadProgress(percent);
        }
      };

      xhr.onload = () => {
        setVideoUploading(false);
        if (xhr.status === 200) {
          const res = JSON.parse(xhr.responseText);
          if (res.success) {
            alert(`视频上传成功！文件大小：${(file.size / 1024 / 1024).toFixed(2)} MB`);
            checkServerStatus();
          } else {
            alert("上传失败：" + res.message);
          }
        } else {
          alert("上传失败，请重试");
        }
      };

      xhr.onerror = () => {
        setVideoUploading(false);
        alert("上传失败，请检查服务器是否运行");
      };

      xhr.open("POST", `${UPLOAD_SERVER}/upload/video`);
      xhr.send(formData);
    } catch (error) {
      console.error("上传失败:", error);
      alert("上传失败，请重试");
      setVideoUploading(false);
    }
  };

  // 删除视频
  const handleDeleteVideo = async () => {
    if (!confirm("确定要删除视频吗？")) return;

    try {
      const res = await fetch(`${UPLOAD_SERVER}/delete/video`, { method: "DELETE" });
      const data = await res.json();
      if (data.success) {
        alert("视频已删除");
        setServerVideo({ exists: false });
      }
    } catch {
      alert("删除失败，请检查服务器");
    }
  };

  // 删除图片
  const handleDeleteImage = (type: "gq" | "gpw" | "teacher") => {
    if (confirm(`确定要删除 ${type.toUpperCase()} 图片吗？`)) {
      if (type === "gq") {
        localStorage.removeItem("gq-image");
        setGqImage(null);
      } else if (type === "gpw") {
        localStorage.removeItem("gpw-image");
        setGpwImage(null);
      } else if (type === "teacher") {
        localStorage.removeItem("teacher-photo");
        setTeacherPhoto(null);
      }
      alert("删除成功！");
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-zinc-950">
        <div className="w-full max-w-md">
          <div className="rounded-2xl border border-white/10 bg-zinc-900 p-8 shadow-soft">
            <div className="mb-6 text-center">
              <div className="mx-auto h-12 w-12 rounded-xl bg-gradient-to-br from-indigo-500 to-fuchsia-500" />
              <h1 className="mt-4 text-2xl font-semibold">后台管理系统</h1>
              <p className="mt-2 text-sm text-zinc-400">请输入管理员密码</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">密码</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-zinc-500 focus:border-indigo-500 focus:outline-none"
                  placeholder="请输入密码"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-xl bg-indigo-500 px-4 py-3 font-semibold text-white hover:bg-indigo-400"
              >
                登录
              </button>
            </form>

            <p className="mt-4 text-center text-xs text-zinc-500">
              默认密码：gqadmin2026
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-950">
      {/* 顶部导航 */}
      <header className="border-b border-white/10 bg-zinc-900/50 backdrop-blur">
        <Container>
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-indigo-500 to-fuchsia-500" />
              <h1 className="text-lg font-semibold">后台管理系统</h1>
            </div>

            <div className="flex items-center gap-4">
              <a
                href="/"
                className="text-sm text-zinc-400 hover:text-white"
              >
                返回首页
              </a>
              <button
                onClick={() => setIsAuthenticated(false)}
                className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium hover:bg-white/10"
              >
                退出登录
              </button>
            </div>
          </div>
        </Container>
      </header>

      <main className="py-12">
        <Container>
          <div className="space-y-8">
            
            {/* 大视频上传（服务器） */}
            <div className="rounded-2xl border border-white/10 bg-zinc-900/50 p-6">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-semibold">教授观点视频</h2>
                  <p className="mt-1 text-sm text-zinc-400">
                    支持上传大视频文件（无大小限制）
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  {/* 服务器状态指示器 */}
                  <div className={`flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium ${
                    serverOnline 
                      ? "bg-green-500/10 text-green-400" 
                      : "bg-red-500/10 text-red-400"
                  }`}>
                    <div className={`h-2 w-2 rounded-full ${serverOnline ? "bg-green-400" : "bg-red-400"}`} />
                    {serverOnline ? "服务器在线" : "服务器离线"}
                  </div>
                  {serverVideo?.exists && (
                    <button
                      onClick={handleDeleteVideo}
                      className="rounded-lg border border-red-500/50 bg-red-500/10 px-4 py-2 text-sm font-medium text-red-400 hover:bg-red-500/20"
                    >
                      删除
                    </button>
                  )}
                </div>
              </div>

              <input
                ref={videoInputRef}
                type="file"
                accept="video/*"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) handleVideoUpload(file);
                }}
                className="hidden"
              />

              {serverVideo?.exists ? (
                <div className="space-y-4">
                  <div className="rounded-xl bg-green-500/10 border border-green-500/20 p-4">
                    <div className="flex items-center gap-3">
                      <div className="text-3xl">✅</div>
                      <div>
                        <div className="font-medium text-green-300">视频已上传</div>
                        <div className="text-sm text-zinc-400">
                          文件大小：{serverVideo.sizeText} | 路径：/videos/professor.mp4
                        </div>
                      </div>
                    </div>
                  </div>
                  <video
                    src="/videos/professor.mp4"
                    controls
                    className="w-full rounded-xl"
                  />
                  <button
                    onClick={() => videoInputRef.current?.click()}
                    className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium hover:bg-white/10"
                    disabled={videoUploading}
                  >
                    更换视频
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {!serverOnline && (
                    <div className="rounded-xl bg-yellow-500/10 border border-yellow-500/20 p-4">
                      <div className="flex items-start gap-3">
                        <div className="text-2xl">⚠️</div>
                        <div>
                          <div className="font-medium text-yellow-300">请先启动上传服务器</div>
                          <div className="mt-1 text-sm text-zinc-400">
                            打开新的终端窗口，运行以下命令：
                          </div>
                          <code className="mt-2 block rounded bg-black/50 px-3 py-2 text-sm text-green-400">
                            cd e:\bolanguanwang\gq-site && node server.js
                          </code>
                          <button
                            onClick={checkServerStatus}
                            className="mt-3 rounded-lg bg-yellow-500/20 px-3 py-1.5 text-sm font-medium text-yellow-300 hover:bg-yellow-500/30"
                          >
                            刷新状态
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  <button
                    onClick={() => videoInputRef.current?.click()}
                    className={`flex h-48 w-full items-center justify-center rounded-xl border-2 border-dashed ${
                      serverOnline 
                        ? "border-white/20 bg-white/5 hover:border-indigo-500/50 hover:bg-white/10" 
                        : "border-white/10 bg-white/[0.02] cursor-not-allowed"
                    }`}
                    disabled={videoUploading || !serverOnline}
                  >
                    <div className="text-center">
                      <div className="text-4xl">🎬</div>
                      <div className="mt-2 text-sm font-medium">
                        {videoUploading ? `上传中... ${uploadProgress}%` : "点击上传大视频"}
                      </div>
                      <div className="mt-1 text-xs text-zinc-500">
                        支持 MP4、WebM、MOV 格式，无大小限制
                      </div>
                    </div>
                  </button>

                  {/* 上传进度条 */}
                  {videoUploading && (
                    <div className="space-y-2">
                      <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-indigo-500 to-fuchsia-500 transition-all duration-300"
                          style={{ width: `${uploadProgress}%` }}
                        />
                      </div>
                      <div className="text-center text-sm text-zinc-400">
                        正在上传... {uploadProgress}%
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* GQ 图片上传 */}
            <div className="rounded-2xl border border-white/10 bg-zinc-900/50 p-6">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-semibold">GQ 介绍图片</h2>
                  <p className="mt-1 text-sm text-zinc-400">
                    用于 GQ 国际化建设板块
                  </p>
                </div>
                {gqImage && (
                  <button
                    onClick={() => handleDeleteImage("gq")}
                    className="rounded-lg border border-red-500/50 bg-red-500/10 px-4 py-2 text-sm font-medium text-red-400 hover:bg-red-500/20"
                  >
                    删除
                  </button>
                )}
              </div>

              <input
                ref={gqInputRef}
                type="file"
                accept="image/*"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) handleImageUpload(file, "gq");
                }}
                className="hidden"
              />

              {gqImage ? (
                <div className="space-y-4">
                  <img
                    src={gqImage}
                    alt="GQ"
                    className="h-64 w-full rounded-xl object-cover"
                  />
                  <button
                    onClick={() => gqInputRef.current?.click()}
                    className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium hover:bg-white/10"
                  >
                    更换图片
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => gqInputRef.current?.click()}
                  className="flex h-48 w-full items-center justify-center rounded-xl border-2 border-dashed border-white/20 bg-white/5 hover:border-indigo-500/50 hover:bg-white/10"
                  disabled={uploading}
                >
                  <div className="text-center">
                    <div className="text-4xl">📷</div>
                    <div className="mt-2 text-sm font-medium">
                      {uploading ? "上传中..." : "点击上传图片"}
                    </div>
                    <div className="mt-1 text-xs text-zinc-500">
                      支持 JPG、PNG 格式
                    </div>
                  </div>
                </button>
              )}
            </div>

            {/* GPW 图片上传 */}
            <div className="rounded-2xl border border-white/10 bg-zinc-900/50 p-6">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-semibold">GPW 合作图片</h2>
                  <p className="mt-1 text-sm text-zinc-400">
                    用于 GPW 合作与协同板块
                  </p>
                </div>
                {gpwImage && (
                  <button
                    onClick={() => handleDeleteImage("gpw")}
                    className="rounded-lg border border-red-500/50 bg-red-500/10 px-4 py-2 text-sm font-medium text-red-400 hover:bg-red-500/20"
                  >
                    删除
                  </button>
                )}
              </div>

              <input
                ref={gpwInputRef}
                type="file"
                accept="image/*"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) handleImageUpload(file, "gpw");
                }}
                className="hidden"
              />

              {gpwImage ? (
                <div className="space-y-4">
                  <img
                    src={gpwImage}
                    alt="GPW"
                    className="h-64 w-full rounded-xl object-cover"
                  />
                  <button
                    onClick={() => gpwInputRef.current?.click()}
                    className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium hover:bg-white/10"
                  >
                    更换图片
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => gpwInputRef.current?.click()}
                  className="flex h-48 w-full items-center justify-center rounded-xl border-2 border-dashed border-white/20 bg-white/5 hover:border-indigo-500/50 hover:bg-white/10"
                  disabled={uploading}
                >
                  <div className="text-center">
                    <div className="text-4xl">📷</div>
                    <div className="mt-2 text-sm font-medium">
                      {uploading ? "上传中..." : "点击上传图片"}
                    </div>
                    <div className="mt-1 text-xs text-zinc-500">
                      支持 JPG、PNG 格式
                    </div>
                  </div>
                </button>
              )}
            </div>

            {/* 教授照片上传 */}
            <div className="rounded-2xl border border-white/10 bg-zinc-900/50 p-6">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-semibold">教授照片</h2>
                  <p className="mt-1 text-sm text-zinc-400">
                    用于 Krzysztof Rybiński 教授介绍板块
                  </p>
                </div>
                {teacherPhoto && (
                  <button
                    onClick={() => handleDeleteImage("teacher")}
                    className="rounded-lg border border-red-500/50 bg-red-500/10 px-4 py-2 text-sm font-medium text-red-400 hover:bg-red-500/20"
                  >
                    删除
                  </button>
                )}
              </div>

              <input
                ref={teacherInputRef}
                type="file"
                accept="image/*"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) handleImageUpload(file, "teacher");
                }}
                className="hidden"
              />

              {teacherPhoto ? (
                <div className="space-y-4">
                  <img
                    src={teacherPhoto}
                    alt="Teacher"
                    className="h-64 w-64 mx-auto rounded-2xl object-cover"
                  />
                  <button
                    onClick={() => teacherInputRef.current?.click()}
                    className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium hover:bg-white/10"
                  >
                    更换照片
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => teacherInputRef.current?.click()}
                  className="flex h-48 w-full items-center justify-center rounded-xl border-2 border-dashed border-white/20 bg-white/5 hover:border-indigo-500/50 hover:bg-white/10"
                  disabled={uploading}
                >
                  <div className="text-center">
                    <div className="text-4xl">👨‍🏫</div>
                    <div className="mt-2 text-sm font-medium">
                      {uploading ? "上传中..." : "点击上传教授照片"}
                    </div>
                    <div className="mt-1 text-xs text-zinc-500">
                      支持 JPG、PNG 格式，建议正方形照片
                    </div>
                  </div>
                </button>
              )}
            </div>

            {/* 操作提示 */}
            <div className="rounded-2xl border border-indigo-500/20 bg-indigo-500/5 p-6">
              <h3 className="font-semibold text-indigo-300">💡 使用提示</h3>
              <ul className="mt-3 space-y-2 text-sm text-zinc-300">
                <li>• <strong>视频上传</strong>：需要先启动上传服务器（node server.js），支持任意大小</li>
                <li>• <strong>图片上传</strong>：保存在浏览器本地存储，建议不超过 5MB</li>
                <li>• GQ/GPW 图片建议尺寸：1200x800 像素</li>
                <li>• 教授照片建议尺寸：500x500 像素（正方形）</li>
                <li>• 视频格式：MP4、WebM、MOV，建议 1920x1080</li>
              </ul>
            </div>
          </div>
        </Container>
      </main>
    </div>
  );
}
