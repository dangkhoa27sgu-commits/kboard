(function(a,g,S,H,A,C,P,I,k,M){"use strict";var l=typeof KBoardCore=="object"?KBoardCore:null;if(!l||l.build!=="20261206154935-4137fe"){l&&l.m&&l.m.packs$registry?l.m.packs$registry.rejectPack("congthuc","20261206154935-4137fe"):typeof console<"u"&&console.error("[K-Board] Gói congthuc cần kboard.js cùng bản build 20261206154935-4137fe");return}const G=String.raw`
# 10-1 :: I :: Mệnh đề và tập hợp
Phủ định mệnh đề "với mọi" :: \overline{\forall x\in X,\ P(x)}\Leftrightarrow \exists x\in X,\ \overline{P(x)}
Phủ định mệnh đề "tồn tại" :: \overline{\exists x\in X,\ P(x)}\Leftrightarrow \forall x\in X,\ \overline{P(x)}
Mệnh đề kéo theo P ⇒ Q (chỉ sai khi P đúng, Q sai) :: P\Rightarrow Q\ \text{sai}\Leftrightarrow P\ \text{đúng},\ Q\ \text{sai}
Mệnh đề tương đương :: P\Leftrightarrow Q\ \text{đúng}\Leftrightarrow P\Rightarrow Q\ \text{và}\ Q\Rightarrow P\ \text{cùng đúng}
Tập con :: A\subset B\Leftrightarrow \left(\forall x,\ x\in A\Rightarrow x\in B\right)
Hai tập hợp bằng nhau :: A=B\Leftrightarrow A\subset B\ \text{và}\ B\subset A
Số tập con của tập có n phần tử :: n(A)=n\ \Rightarrow\ A\ \text{có}\ 2^{n}\ \text{tập con}
Giao của hai tập hợp :: A\cap B=\{x\mid x\in A\ \text{và}\ x\in B\}
Hợp của hai tập hợp :: A\cup B=\{x\mid x\in A\ \text{hoặc}\ x\in B\}
Hiệu của hai tập hợp :: A\setminus B=\{x\mid x\in A\ \text{và}\ x\notin B\}
Phần bù (A ⊂ E) :: C_E A=E\setminus A
Số phần tử của hợp :: n(A\cup B)=n(A)+n(B)-n(A\cap B)
Đoạn, khoảng :: [a;b]=\{x\in\mathbb{R}\mid a\le x\le b\},\quad (a;+\infty)=\{x\in\mathbb{R}\mid x>a\}
Các tập hợp số :: \mathbb{N}\subset\mathbb{Z}\subset\mathbb{Q}\subset\mathbb{R}

# 10-2 :: II :: Bất phương trình và hệ bất phương trình bậc nhất hai ẩn
Bất phương trình bậc nhất hai ẩn :: ax+by+c<0\ \ (\le,\ >,\ \ge),\quad a^2+b^2\ne 0
Nghiệm của bất phương trình :: (x_0;y_0)\ \text{là nghiệm}\Leftrightarrow ax_0+by_0+c<0
Đường thẳng bờ của miền nghiệm :: d:\ ax+by+c=0\ \text{chia mặt phẳng thành hai nửa mặt phẳng}
Xác định miền nghiệm :: \text{thay } M_0(x_0;y_0)\notin d\ \text{(thường lấy } O(0;0))\ \text{vào } ax+by+c
Bất phương trình dấu < hoặc > :: \text{bờ } d\ \text{không thuộc miền nghiệm (vẽ nét đứt)}
Miền nghiệm của hệ :: \text{miền nghiệm hệ}=\text{giao các miền nghiệm của từng bất phương trình}
Giá trị lớn nhất, nhỏ nhất của F = ax + by :: F(x;y)=ax+by\ \text{đạt max, min tại một đỉnh của miền đa giác}
Bài toán tối ưu (quy trình) :: \text{vẽ miền nghiệm}\to\text{tìm các đỉnh}\to\text{tính } F\ \text{tại các đỉnh}\to\text{so sánh}

# 10-3 :: III :: Hệ thức lượng trong tam giác
Hai góc bù nhau (sin, cos) :: \sin(180^\circ-\alpha)=\sin\alpha,\quad \cos(180^\circ-\alpha)=-\cos\alpha
Hai góc bù nhau (tan, cot) :: \tan(180^\circ-\alpha)=-\tan\alpha,\quad \cot(180^\circ-\alpha)=-\cot\alpha
Hệ thức cơ bản :: \sin^2\alpha+\cos^2\alpha=1
Tang, côtang :: \tan\alpha=\dfrac{\sin\alpha}{\cos\alpha},\quad \cot\alpha=\dfrac{\cos\alpha}{\sin\alpha}
Định lí côsin :: a^2=b^2+c^2-2bc\cos A
Hệ quả định lí côsin :: \cos A=\dfrac{b^2+c^2-a^2}{2bc}
Định lí sin :: \dfrac{a}{\sin A}=\dfrac{b}{\sin B}=\dfrac{c}{\sin C}=2R
Độ dài đường trung tuyến :: m_a^2=\dfrac{2\left(b^2+c^2\right)-a^2}{4}
Diện tích theo đường cao :: S=\dfrac{1}{2}a\,h_a=\dfrac{1}{2}b\,h_b=\dfrac{1}{2}c\,h_c
Diện tích theo hai cạnh và góc xen giữa :: S=\dfrac{1}{2}bc\sin A=\dfrac{1}{2}ca\sin B=\dfrac{1}{2}ab\sin C
Diện tích theo bán kính đường tròn ngoại tiếp :: S=\dfrac{abc}{4R}
Diện tích theo bán kính đường tròn nội tiếp :: S=p\,r,\quad p=\dfrac{a+b+c}{2}
Công thức Heron :: S=\sqrt{p(p-a)(p-b)(p-c)}

# 10-4 :: IV :: Vectơ
Quy tắc ba điểm :: \overrightarrow{AB}+\overrightarrow{BC}=\overrightarrow{AC}
Quy tắc hiệu :: \overrightarrow{OB}-\overrightarrow{OA}=\overrightarrow{AB}
Quy tắc hình bình hành ABCD :: \overrightarrow{AB}+\overrightarrow{AD}=\overrightarrow{AC}
Trung điểm I của đoạn AB :: \overrightarrow{IA}+\overrightarrow{IB}=\overrightarrow{0},\quad \overrightarrow{MA}+\overrightarrow{MB}=2\overrightarrow{MI}
Trọng tâm G của tam giác ABC :: \overrightarrow{GA}+\overrightarrow{GB}+\overrightarrow{GC}=\overrightarrow{0},\quad \overrightarrow{MA}+\overrightarrow{MB}+\overrightarrow{MC}=3\overrightarrow{MG}
Hai vectơ cùng phương :: \overrightarrow{a}\ \text{cùng phương}\ \overrightarrow{b}\ (\overrightarrow{b}\ne\overrightarrow{0})\Leftrightarrow \exists k\in\mathbb{R}:\ \overrightarrow{a}=k\overrightarrow{b}
Ba điểm thẳng hàng :: A,B,C\ \text{thẳng hàng}\Leftrightarrow \overrightarrow{AB}=k\,\overrightarrow{AC}
Tích vô hướng :: \overrightarrow{a}\cdot\overrightarrow{b}=|\overrightarrow{a}|\,|\overrightarrow{b}|\cos\left(\overrightarrow{a},\overrightarrow{b}\right)
Toạ độ vectơ AB :: \overrightarrow{AB}=\left(x_B-x_A;\ y_B-y_A\right)
Độ dài vectơ :: \overrightarrow{a}=(x;y)\Rightarrow |\overrightarrow{a}|=\sqrt{x^2+y^2}
Tích vô hướng theo toạ độ :: \overrightarrow{a}\cdot\overrightarrow{b}=x x'+y y'
Góc giữa hai vectơ :: \cos\left(\overrightarrow{a},\overrightarrow{b}\right)=\dfrac{xx'+yy'}{\sqrt{x^2+y^2}\cdot\sqrt{x'^2+y'^2}}
Hai vectơ vuông góc :: \overrightarrow{a}\perp\overrightarrow{b}\Leftrightarrow xx'+yy'=0
Toạ độ trung điểm, trọng tâm :: I\left(\dfrac{x_A+x_B}{2};\dfrac{y_A+y_B}{2}\right),\quad G\left(\dfrac{x_A+x_B+x_C}{3};\dfrac{y_A+y_B+y_C}{3}\right)

# 10-5 :: V :: Các số đặc trưng của mẫu số liệu không ghép nhóm
Số trung bình :: \bar{x}=\dfrac{x_1+x_2+\cdots+x_n}{n}
Số trung bình (bảng tần số) :: \bar{x}=\dfrac{n_1x_1+n_2x_2+\cdots+n_kx_k}{n}
Trung vị (n lẻ / n chẵn) :: M_e=x_{\frac{n+1}{2}}\quad\text{hoặc}\quad M_e=\dfrac{1}{2}\left(x_{\frac{n}{2}}+x_{\frac{n}{2}+1}\right)
Tứ phân vị :: Q_2=M_e;\ \ Q_1, Q_3\ \text{là trung vị của nửa dưới, nửa trên}
Mốt :: M_o:\ \text{giá trị có tần số lớn nhất}
Khoảng biến thiên :: R=x_{\max}-x_{\min}
Khoảng tứ phân vị :: \Delta_Q=Q_3-Q_1
Giá trị ngoại lệ :: x<Q_1-1{,}5\,\Delta_Q\quad\text{hoặc}\quad x>Q_3+1{,}5\,\Delta_Q
Phương sai :: s^2=\dfrac{1}{n}\sum\limits_{i=1}^{n}\left(x_i-\bar{x}\right)^2=\dfrac{1}{n}\sum\limits_{i=1}^{n}x_i^2-\bar{x}^2
Độ lệch chuẩn :: s=\sqrt{s^2}
Sai số tuyệt đối :: \Delta_a=|\bar{a}-a|\le d
Sai số tương đối :: \delta_a=\dfrac{\Delta_a}{|a|}\le\dfrac{d}{|a|}

# 10-6 :: VI :: Hàm số, đồ thị và ứng dụng
Hàm số đồng biến trên K :: x_1<x_2\Rightarrow f(x_1)<f(x_2)
Hàm số nghịch biến trên K :: x_1<x_2\Rightarrow f(x_1)>f(x_2)
Hàm số bậc hai :: y=ax^2+bx+c\quad(a\ne0),\qquad \Delta=b^2-4ac
Toạ độ đỉnh parabol :: I\left(-\dfrac{b}{2a};\,-\dfrac{\Delta}{4a}\right)
Trục đối xứng :: x=-\dfrac{b}{2a}
Giá trị nhỏ nhất (a > 0) :: \min y=-\dfrac{\Delta}{4a}\ \text{ tại } x=-\dfrac{b}{2a}
Giá trị lớn nhất (a < 0) :: \max y=-\dfrac{\Delta}{4a}\ \text{ tại } x=-\dfrac{b}{2a}
Biệt thức thu gọn (b = 2b') :: \Delta'=b'^2-ac
Nghiệm phương trình bậc hai :: x_{1,2}=\dfrac{-b\pm\sqrt{\Delta}}{2a}
Định lí Viète :: x_1+x_2=-\dfrac{b}{a},\quad x_1x_2=\dfrac{c}{a}
Dấu tam thức bậc hai (Δ < 0) :: \Delta<0\Rightarrow a\,f(x)>0,\ \forall x\in\mathbb{R}
Dấu tam thức bậc hai (Δ = 0) :: \Delta=0\Rightarrow a\,f(x)>0,\ \forall x\ne-\dfrac{b}{2a}
Dấu tam thức bậc hai (Δ > 0) :: a\,f(x)<0\Leftrightarrow x_1<x<x_2;\qquad a\,f(x)>0\Leftrightarrow x<x_1\ \text{hoặc}\ x>x_2
Phương trình chứa căn (dạng 1) :: \sqrt{f(x)}=g(x)\Leftrightarrow\begin{cases}g(x)\ge0\\ f(x)=g^2(x)\end{cases}
Phương trình chứa căn (dạng 2) :: \sqrt{f(x)}=\sqrt{g(x)}\Leftrightarrow\begin{cases}f(x)\ge0\\ f(x)=g(x)\end{cases}

# 10-7 :: VII :: Phương pháp toạ độ trong mặt phẳng
Phương trình tổng quát của đường thẳng :: ax+by+c=0,\quad \overrightarrow{n}=(a;b)\ne\overrightarrow{0}
Phương trình tham số :: \begin{cases}x=x_0+u_1t\\ y=y_0+u_2t\end{cases},\quad \overrightarrow{u}=(u_1;u_2)
Đường thẳng qua hai điểm :: \dfrac{x-x_A}{x_B-x_A}=\dfrac{y-y_A}{y_B-y_A}
Phương trình đoạn chắn :: \dfrac{x}{a}+\dfrac{y}{b}=1
Khoảng cách hai điểm :: AB=\sqrt{\left(x_B-x_A\right)^2+\left(y_B-y_A\right)^2}
Khoảng cách từ điểm đến đường thẳng :: d(M,\Delta)=\dfrac{\left|ax_0+by_0+c\right|}{\sqrt{a^2+b^2}}
Góc giữa hai đường thẳng :: \cos\left(\Delta_1,\Delta_2\right)=\dfrac{\left|a_1a_2+b_1b_2\right|}{\sqrt{a_1^2+b_1^2}\cdot\sqrt{a_2^2+b_2^2}}
Hai đường thẳng vuông góc :: \Delta_1\perp\Delta_2\Leftrightarrow a_1a_2+b_1b_2=0
Phương trình đường tròn :: (x-a)^2+(y-b)^2=R^2
Đường tròn dạng khai triển :: x^2+y^2-2ax-2by+c=0,\quad R=\sqrt{a^2+b^2-c}\ \left(a^2+b^2-c>0\right)
Tiếp tuyến tại M₀ thuộc đường tròn :: (x_0-a)(x-x_0)+(y_0-b)(y-y_0)=0
Điều kiện tiếp xúc :: \Delta\ \text{tiếp xúc}\ (C)\Leftrightarrow d(I,\Delta)=R
Elip :: \dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}=1\ \ (a>b>0),\quad c^2=a^2-b^2
Hypebol :: \dfrac{x^2}{a^2}-\dfrac{y^2}{b^2}=1\ \ (a,b>0),\quad c^2=a^2+b^2
Parabol :: y^2=2px\ (p>0),\quad F\left(\dfrac{p}{2};0\right),\quad \Delta:\ x=-\dfrac{p}{2}

# 10-8 :: VIII :: Đại số tổ hợp
Quy tắc cộng :: m+n\ \text{cách}
Quy tắc nhân :: m\cdot n\ \text{cách}
Hoán vị :: P_n=n!=n(n-1)\cdots2\cdot1
Chỉnh hợp :: A_n^k=\dfrac{n!}{(n-k)!}\quad(1\le k\le n)
Tổ hợp :: C_n^k=\dfrac{n!}{k!\,(n-k)!}\quad(0\le k\le n)
Quy ước :: 0!=1,\quad C_n^0=C_n^n=1
Tính chất tổ hợp :: C_n^k=C_n^{n-k},\qquad C_n^k+C_n^{k+1}=C_{n+1}^{k+1}
Nhị thức Newton (n = 4) :: (a+b)^4=a^4+4a^3b+6a^2b^2+4ab^3+b^4
Nhị thức Newton (n = 5) :: (a+b)^5=a^5+5a^4b+10a^3b^2+10a^2b^3+5ab^4+b^5
Nhị thức Newton tổng quát :: (a+b)^n=\sum\limits_{k=0}^{n}C_n^k\,a^{n-k}b^k
Số hạng tổng quát :: T_{k+1}=C_n^k\,a^{n-k}b^k
Số đường chéo của đa giác n cạnh :: C_n^2-n=\dfrac{n(n-3)}{2}

# 10-9 :: IX :: Tính xác suất theo định nghĩa cổ điển
Xác suất của biến cố :: P(A)=\dfrac{n(A)}{n(\Omega)}
Tính chất :: 0\le P(A)\le1,\quad P(\varnothing)=0,\quad P(\Omega)=1
Biến cố đối :: P\left(\overline{A}\right)=1-P(A)
Xác suất "ít nhất một" :: P(\text{ít nhất một})=1-P(\text{không có})
Gieo 2 con xúc xắc / tung n đồng xu :: n(\Omega)=36;\qquad n(\Omega)=2^n
Chọn k phần tử từ n phần tử :: n(\Omega)=C_n^k
`,N=String.raw`
# 11-1 :: I :: Hàm số lượng giác và phương trình lượng giác
Đổi độ sang radian :: \pi\ \text{rad}=180^\circ,\qquad \alpha^\circ=\dfrac{\alpha\pi}{180}\ \text{rad}
Độ dài cung tròn :: l=R\,\alpha
Hệ thức cơ bản :: \sin^2x+\cos^2x=1,\quad 1+\tan^2x=\dfrac{1}{\cos^2x},\quad 1+\cot^2x=\dfrac{1}{\sin^2x}
Góc đối nhau :: \cos(-x)=\cos x,\quad \sin(-x)=-\sin x,\quad \tan(-x)=-\tan x
Góc bù nhau :: \sin(\pi-x)=\sin x,\quad \cos(\pi-x)=-\cos x
Góc phụ nhau :: \sin\left(\dfrac{\pi}{2}-x\right)=\cos x,\quad \cos\left(\dfrac{\pi}{2}-x\right)=\sin x
Góc hơn kém π :: \sin(\pi+x)=-\sin x,\quad \cos(\pi+x)=-\cos x,\quad \tan(\pi+x)=\tan x
Công thức cộng (cos) :: \cos(a\pm b)=\cos a\cos b\mp\sin a\sin b
Công thức cộng (sin) :: \sin(a\pm b)=\sin a\cos b\pm\cos a\sin b
Công thức cộng (tan) :: \tan(a\pm b)=\dfrac{\tan a\pm\tan b}{1\mp\tan a\tan b}
Công thức nhân đôi :: \sin2a=2\sin a\cos a,\quad \cos2a=\cos^2a-\sin^2a=2\cos^2a-1=1-2\sin^2a
Công thức hạ bậc :: \cos^2a=\dfrac{1+\cos2a}{2},\qquad \sin^2a=\dfrac{1-\cos2a}{2}
Tích thành tổng (cos·cos) :: \cos a\cos b=\dfrac{1}{2}\left[\cos(a-b)+\cos(a+b)\right]
Tích thành tổng (sin·sin, sin·cos) :: \sin a\sin b=\dfrac{1}{2}\left[\cos(a-b)-\cos(a+b)\right],\quad \sin a\cos b=\dfrac{1}{2}\left[\sin(a-b)+\sin(a+b)\right]
Tổng thành tích (cos) :: \cos a+\cos b=2\cos\dfrac{a+b}{2}\cos\dfrac{a-b}{2},\quad \cos a-\cos b=-2\sin\dfrac{a+b}{2}\sin\dfrac{a-b}{2}
Tổng thành tích (sin) :: \sin a+\sin b=2\sin\dfrac{a+b}{2}\cos\dfrac{a-b}{2},\quad \sin a-\sin b=2\cos\dfrac{a+b}{2}\sin\dfrac{a-b}{2}
Chu kì tuần hoàn :: y=\sin x,\ y=\cos x:\ T=2\pi;\qquad y=\tan x,\ y=\cot x:\ T=\pi
Phương trình sin x = sin α :: \sin x=\sin\alpha\Leftrightarrow x=\alpha+k2\pi\ \ \text{hoặc}\ \ x=\pi-\alpha+k2\pi
Phương trình cos x = cos α :: \cos x=\cos\alpha\Leftrightarrow x=\pm\alpha+k2\pi
Phương trình tan, cot :: \tan x=\tan\alpha\Leftrightarrow x=\alpha+k\pi;\qquad \cot x=\cot\alpha\Leftrightarrow x=\alpha+k\pi
Trường hợp đặc biệt :: \sin x=0\Leftrightarrow x=k\pi;\quad \cos x=0\Leftrightarrow x=\dfrac{\pi}{2}+k\pi;\quad \sin x=1\Leftrightarrow x=\dfrac{\pi}{2}+k2\pi
Biến đổi a sin x + b cos x (tính nhanh) :: a\sin x+b\cos x=\sqrt{a^2+b^2}\,\sin(x+\varphi),\quad \cos\varphi=\dfrac{a}{\sqrt{a^2+b^2}},\ \sin\varphi=\dfrac{b}{\sqrt{a^2+b^2}}
Điều kiện có nghiệm :: a\sin x+b\cos x=c\ \text{có nghiệm}\Leftrightarrow a^2+b^2\ge c^2

# 11-2 :: II :: Dãy số. Cấp số cộng và cấp số nhân
Dãy số tăng / giảm :: u_{n+1}>u_n\ \ \forall n\in\mathbb{N}^*\quad/\quad u_{n+1}<u_n\ \ \forall n\in\mathbb{N}^*
Dãy số bị chặn :: m\le u_n\le M,\ \forall n\in\mathbb{N}^*
Cấp số cộng — định nghĩa :: u_{n+1}=u_n+d
Số hạng tổng quát CSC :: u_n=u_1+(n-1)d
Tính chất CSC :: u_k=\dfrac{u_{k-1}+u_{k+1}}{2}\quad(k\ge2)
Tổng n số hạng đầu CSC :: S_n=\dfrac{n\left(u_1+u_n\right)}{2}=\dfrac{n\left[2u_1+(n-1)d\right]}{2}
Cấp số nhân — định nghĩa :: u_{n+1}=u_n\cdot q
Số hạng tổng quát CSN :: u_n=u_1\,q^{n-1}
Tính chất CSN :: u_k^2=u_{k-1}\cdot u_{k+1}\quad(k\ge2)
Tổng n số hạng đầu CSN :: S_n=u_1\dfrac{1-q^n}{1-q}\quad(q\ne1);\qquad S_n=n\,u_1\quad(q=1)
Ba số lập CSC / CSN (tính nhanh) :: a,b,c\ \text{lập CSC}\Leftrightarrow a+c=2b;\qquad \text{lập CSN}\Leftrightarrow ac=b^2
Lãi kép :: T_n=A\,(1+r)^n

# 11-3 :: III :: Các số đặc trưng đo xu thế trung tâm của mẫu số liệu ghép nhóm
Giá trị đại diện của nhóm :: c_i=\dfrac{a_i+a_{i+1}}{2}
Số trung bình :: \bar{x}=\dfrac{m_1c_1+m_2c_2+\cdots+m_kc_k}{n}
Trung vị :: M_e=a_p+\dfrac{\frac{n}{2}-\left(m_1+\cdots+m_{p-1}\right)}{m_p}\left(a_{p+1}-a_p\right)
Tứ phân vị thứ nhất :: Q_1=a_p+\dfrac{\frac{n}{4}-\left(m_1+\cdots+m_{p-1}\right)}{m_p}\left(a_{p+1}-a_p\right)
Tứ phân vị thứ hai :: Q_2=M_e
Tứ phân vị thứ ba :: Q_3=a_p+\dfrac{\frac{3n}{4}-\left(m_1+\cdots+m_{p-1}\right)}{m_p}\left(a_{p+1}-a_p\right)
Mốt :: M_o=a_j+\dfrac{m_j-m_{j-1}}{\left(m_j-m_{j-1}\right)+\left(m_j-m_{j+1}\right)}\cdot h
Kí hiệu :: [a_p;a_{p+1})\ \text{là nhóm chứa } M_e\ (Q_1, Q_3);\quad h=a_{j+1}-a_j

# 11-4 :: IV :: Quan hệ song song trong không gian
Bắc cầu song song :: a\parallel b,\ b\parallel c\Rightarrow a\parallel c
Đường thẳng song song với mặt phẳng :: a\not\subset(P),\ a\parallel b,\ b\subset(P)\Rightarrow a\parallel(P)
Giao tuyến song song (1) :: a\parallel(P),\ a\subset(Q),\ (P)\cap(Q)=d\Rightarrow d\parallel a
Giao tuyến song song (2) :: (P)\parallel a,\ (Q)\parallel a,\ (P)\cap(Q)=d\Rightarrow d\parallel a
Định lí ba giao tuyến :: (P)\cap(Q)=a,\ (Q)\cap(R)=b,\ (R)\cap(P)=c\Rightarrow a,b,c\ \text{đồng quy hoặc đôi một song song}
Hai mặt phẳng song song :: a,b\subset(P),\ a\cap b=I,\ a\parallel(Q),\ b\parallel(Q)\Rightarrow(P)\parallel(Q)
Mặt phẳng cắt hai mặt phẳng song song :: (P)\parallel(Q),\ (R)\cap(P)=a,\ (R)\cap(Q)=b\Rightarrow a\parallel b
Định lí Thalès trong không gian :: \dfrac{AB}{A'B'}=\dfrac{BC}{B'C'}=\dfrac{CA}{C'A'}
Hình lăng trụ :: AA'\parallel BB'\parallel CC',\quad AA'=BB'=CC'
Phép chiếu song song :: AB\parallel CD\Rightarrow\dfrac{A'B'}{C'D'}=\dfrac{AB}{CD}
Giao điểm đường thẳng và mặt phẳng :: b\subset(P),\ b\cap a=M\Rightarrow M=a\cap(P)

# 11-5 :: V :: Giới hạn. Hàm số liên tục
Giới hạn dãy số cơ bản :: \lim\dfrac{1}{n^k}=0\ (k>0),\qquad \lim q^n=0\ (|q|<1)
Giới hạn phân thức (cùng bậc) :: \lim\dfrac{a_kn^k+\cdots+a_0}{b_kn^k+\cdots+b_0}=\dfrac{a_k}{b_k}
Tổng cấp số nhân lùi vô hạn :: S=u_1+u_1q+u_1q^2+\cdots=\dfrac{u_1}{1-q}\quad(|q|<1)
Giới hạn hàm số cơ bản :: \lim\limits_{x\to x_0}c=c,\quad \lim\limits_{x\to x_0}x=x_0,\quad \lim\limits_{x\to\pm\infty}\dfrac{c}{x^k}=0
Giới hạn một bên :: \lim\limits_{x\to0^+}\dfrac{1}{x}=+\infty,\qquad \lim\limits_{x\to0^-}\dfrac{1}{x}=-\infty
Điều kiện tồn tại giới hạn :: \lim\limits_{x\to x_0}f(x)=L\Leftrightarrow\lim\limits_{x\to x_0^+}f(x)=\lim\limits_{x\to x_0^-}f(x)=L
Quy tắc giới hạn vô cực :: \lim f(x)=L>0,\ \lim g(x)=+\infty\Rightarrow\lim f(x)g(x)=+\infty
Nhân liên hợp (khử dạng 0/0) :: \sqrt{A}-B=\dfrac{A-B^2}{\sqrt{A}+B}
Giới hạn hay dùng (tính nhanh) :: \lim\limits_{x\to+\infty}\left(\sqrt{x^2+ax+b}-x\right)=\dfrac{a}{2}
Hàm số liên tục tại x₀ :: \lim\limits_{x\to x_0}f(x)=f(x_0)
Định lí giá trị trung gian :: f\ \text{liên tục trên } [a;b],\ f(a)f(b)<0\Rightarrow\exists c\in(a;b):\ f(c)=0

# 11-6 :: VI :: Hàm số mũ và hàm số lôgarit
Luỹ thừa (nhân, chia) :: a^m\cdot a^n=a^{m+n},\qquad \dfrac{a^m}{a^n}=a^{m-n}
Luỹ thừa của luỹ thừa, của tích :: \left(a^m\right)^n=a^{mn},\qquad (ab)^n=a^nb^n
Luỹ thừa số mũ hữu tỉ :: a^{\frac{m}{n}}=\sqrt[n]{a^m}\quad(a>0)
Định nghĩa lôgarit :: \log_ab=\alpha\Leftrightarrow a^\alpha=b\quad(0<a\ne1,\ b>0)
Lôgarit đặc biệt :: \log_a1=0,\quad \log_aa=1,\quad a^{\log_ab}=b
Lôgarit của tích, thương :: \log_a(bc)=\log_ab+\log_ac,\qquad \log_a\dfrac{b}{c}=\log_ab-\log_ac
Lôgarit của luỹ thừa :: \log_ab^\alpha=\alpha\log_ab,\qquad \log_{a^\beta}b=\dfrac{1}{\beta}\log_ab
Đổi cơ số :: \log_ab=\dfrac{\log_cb}{\log_ca},\qquad \log_ab=\dfrac{1}{\log_ba}
Lôgarit thập phân, tự nhiên :: \lg b=\log_{10}b,\qquad \ln b=\log_eb
Hàm số mũ y = aˣ :: \mathcal{D}=\mathbb{R},\ y>0;\quad a>1:\ \text{đồng biến};\quad 0<a<1:\ \text{nghịch biến}
Hàm số lôgarit y = logₐx :: \mathcal{D}=(0;+\infty);\quad a>1:\ \text{đồng biến};\quad 0<a<1:\ \text{nghịch biến}
Phương trình mũ cơ bản :: a^x=b\Leftrightarrow x=\log_ab\quad(b>0)
Phương trình lôgarit cơ bản :: \log_ax=b\Leftrightarrow x=a^b
Bất phương trình mũ :: a>1:\ a^{f(x)}>a^{g(x)}\Leftrightarrow f(x)>g(x);\qquad 0<a<1:\ \text{đổi chiều}
Bất phương trình lôgarit :: a>1:\ \log_af(x)>\log_ag(x)\Leftrightarrow f(x)>g(x)>0
Tăng trưởng liên tục :: S=A\,e^{rt}

# 11-7 :: VII :: Quan hệ vuông góc trong không gian
Góc giữa hai đường thẳng :: (a,b)=(a',b'),\quad a'\parallel a,\ b'\parallel b
Hai đường thẳng vuông góc :: a\perp b\Leftrightarrow\overrightarrow{u}_a\cdot\overrightarrow{u}_b=0
Đường thẳng vuông góc với mặt phẳng :: d\perp a,\ d\perp b;\ a,b\subset(P)\ \text{cắt nhau}\Rightarrow d\perp(P)
Định lí ba đường vuông góc :: a\subset(P),\ b'\ \text{là hình chiếu của } b\ \text{trên } (P):\ a\perp b\Leftrightarrow a\perp b'
Hai mặt phẳng vuông góc :: a\subset(Q),\ a\perp(P)\Rightarrow(Q)\perp(P)
Tính chất hai mặt phẳng vuông góc :: (P)\perp(Q),\ (P)\cap(Q)=d,\ a\subset(P),\ a\perp d\Rightarrow a\perp(Q)
Góc giữa đường thẳng và mặt phẳng :: \left(d,(P)\right)=(d,d'),\quad d'\ \text{là hình chiếu của } d\ \text{trên } (P)
Góc nhị diện :: \left[P,d,Q\right]=\widehat{xOy},\quad Ox\subset(P),\ Oy\subset(Q),\ Ox\perp d,\ Oy\perp d
Diện tích hình chiếu :: S'=S\cdot\cos\varphi
Khoảng cách từ điểm đến mặt phẳng :: d\left(M,(P)\right)=MH,\quad MH\perp(P)
Tỉ số khoảng cách :: MN\cap(P)=I\Rightarrow\dfrac{d\left(M,(P)\right)}{d\left(N,(P)\right)}=\dfrac{MI}{NI}
Hai đường thẳng chéo nhau :: d(a,b)=d\left(a,(P)\right),\quad (P)\supset b,\ (P)\parallel a
Tứ diện vuông OABC (tính nhanh) :: \dfrac{1}{h^2}=\dfrac{1}{OA^2}+\dfrac{1}{OB^2}+\dfrac{1}{OC^2}
Thể tích khối chóp :: V=\dfrac{1}{3}B\,h
Thể tích khối lăng trụ :: V=B\,h
Thể tích khối chóp cụt đều :: V=\dfrac{h}{3}\left(S+\sqrt{SS'}+S'\right)

# 11-8 :: VIII :: Các quy tắc tính xác suất
Công thức cộng xác suất :: P(A\cup B)=P(A)+P(B)-P(AB)
Hai biến cố xung khắc :: AB=\varnothing\Rightarrow P(A\cup B)=P(A)+P(B)
Công thức nhân (độc lập) :: A,B\ \text{độc lập}\Leftrightarrow P(AB)=P(A)\cdot P(B)
Biến cố đối :: P\left(\overline{A}\right)=1-P(A)
Các cặp độc lập kéo theo :: A,B\ \text{độc lập}\Rightarrow\overline{A},B;\ A,\overline{B};\ \overline{A},\overline{B}\ \text{độc lập}
Ba biến cố độc lập :: P(ABC)=P(A)\,P(B)\,P(C)
"Ít nhất một" (n biến cố độc lập) :: P=1-P\left(\overline{A_1}\right)P\left(\overline{A_2}\right)\cdots P\left(\overline{A_n}\right)
Sơ đồ cây :: P=\sum\left(\text{tích các xác suất trên mỗi nhánh}\right)
Phép thử lặp (tham khảo) :: P_n(k)=C_n^k\,p^k(1-p)^{n-k}

# 11-9 :: IX :: Đạo hàm
Định nghĩa đạo hàm :: f'(x_0)=\lim\limits_{x\to x_0}\dfrac{f(x)-f(x_0)}{x-x_0}
Phương trình tiếp tuyến :: y=f'(x_0)(x-x_0)+f(x_0)
Hệ số góc tiếp tuyến :: k=f'(x_0)
Đạo hàm luỹ thừa, hằng số :: (c)'=0,\qquad \left(x^n\right)'=n\,x^{n-1}
Căn thức, nghịch đảo :: \left(\sqrt{x}\right)'=\dfrac{1}{2\sqrt{x}},\qquad \left(\dfrac{1}{x}\right)'=-\dfrac{1}{x^2}
Đạo hàm sin, cos :: (\sin x)'=\cos x,\qquad (\cos x)'=-\sin x
Đạo hàm tan, cot :: (\tan x)'=\dfrac{1}{\cos^2x},\qquad (\cot x)'=-\dfrac{1}{\sin^2x}
Đạo hàm mũ :: \left(e^x\right)'=e^x,\qquad \left(a^x\right)'=a^x\ln a
Đạo hàm lôgarit :: (\ln x)'=\dfrac{1}{x},\qquad \left(\log_ax\right)'=\dfrac{1}{x\ln a}
Tổng, hiệu, tích :: (u\pm v)'=u'\pm v',\qquad (uv)'=u'v+uv'
Thương :: \left(\dfrac{u}{v}\right)'=\dfrac{u'v-uv'}{v^2}
Hàm hợp (luỹ thừa, căn) :: \left(u^n\right)'=n\,u^{n-1}u',\qquad \left(\sqrt{u}\right)'=\dfrac{u'}{2\sqrt{u}}
Hàm hợp (lượng giác, mũ, lôgarit) :: (\sin u)'=u'\cos u,\quad \left(e^u\right)'=u'e^u,\quad (\ln u)'=\dfrac{u'}{u}
Phân thức bậc nhất (tính nhanh) :: \left(\dfrac{ax+b}{cx+d}\right)'=\dfrac{ad-bc}{(cx+d)^2}
Đạo hàm cấp hai :: f''(x)=\left(f'(x)\right)'
Ý nghĩa vật lí :: v(t)=s'(t),\qquad a(t)=v'(t)=s''(t)
`,K=String.raw`
# 12-1 :: I :: Ứng dụng đạo hàm để khảo sát và vẽ đồ thị hàm số
Tính đơn điệu :: f'(x)\ge0\ \forall x\in K\ (\text{dấu = tại hữu hạn điểm})\Rightarrow f\ \text{đồng biến trên } K
Điều kiện đủ có cực trị :: f'(x_0)=0\ \text{và } f'\ \text{đổi dấu khi qua } x_0\Rightarrow x_0\ \text{là điểm cực trị}
Dấu hiệu đạo hàm cấp hai :: f'(x_0)=0:\ \ f''(x_0)>0\Rightarrow\text{cực tiểu};\quad f''(x_0)<0\Rightarrow\text{cực đại}
GTLN, GTNN trên đoạn :: \max_{[a;b]}f=\max\left\{f(a),\,f(b),\,f(x_i)\right\},\quad f'(x_i)=0\ \text{hoặc không xác định}
Tiệm cận đứng :: \lim\limits_{x\to x_0^{+}}f(x)=\pm\infty\ \text{hoặc}\ \lim\limits_{x\to x_0^{-}}f(x)=\pm\infty\Rightarrow x=x_0
Tiệm cận ngang :: \lim\limits_{x\to+\infty}f(x)=y_0\ \text{hoặc}\ \lim\limits_{x\to-\infty}f(x)=y_0\Rightarrow y=y_0
Tiệm cận xiên :: y=ax+b,\quad a=\lim\limits_{x\to\pm\infty}\dfrac{f(x)}{x},\quad b=\lim\limits_{x\to\pm\infty}\left[f(x)-ax\right]
Hàm bậc ba :: y=ax^3+bx^2+cx+d\ (a\ne0),\qquad y'=3ax^2+2bx+c
Hàm bậc ba có hai cực trị :: b^2-3ac>0
Hàm bậc ba đơn điệu trên ℝ :: b^2-3ac\le0\quad(\text{đồng biến nếu } a>0,\ \text{nghịch biến nếu } a<0)
Tâm đối xứng của đồ thị bậc ba :: I\left(-\dfrac{b}{3a};\,y\left(-\dfrac{b}{3a}\right)\right),\quad y''\left(-\dfrac{b}{3a}\right)=0
Đường thẳng qua hai điểm cực trị (tính nhanh) :: y=\left(\dfrac{2c}{3}-\dfrac{2b^2}{9a}\right)x+d-\dfrac{bc}{9a}
Hàm trùng phương :: y=ax^4+bx^2+c:\quad 3\ \text{cực trị}\Leftrightarrow ab<0;\quad 1\ \text{cực trị}\Leftrightarrow ab\ge0
Phân thức bậc nhất / bậc nhất :: y=\dfrac{ax+b}{cx+d}\ (c\ne0,\ ad-bc\ne0),\qquad y'=\dfrac{ad-bc}{(cx+d)^2}
Tiệm cận và tâm đối xứng (1/1) :: x=-\dfrac{d}{c},\quad y=\dfrac{a}{c},\quad I\left(-\dfrac{d}{c};\dfrac{a}{c}\right)
Phân thức bậc hai / bậc nhất :: y=\dfrac{ax^2+bx+c}{dx+e}=\alpha x+\beta+\dfrac{\gamma}{dx+e}\Rightarrow x=-\dfrac{e}{d},\ \ y=\alpha x+\beta
Đạo hàm phân thức 2/1 (tính nhanh) :: \left(\dfrac{ax^2+bx+c}{dx+e}\right)'=\dfrac{ad\,x^2+2ae\,x+(be-cd)}{(dx+e)^2}
Ứng dụng thực tế :: \text{tốc độ thay đổi của đại lượng } f(t)\ \text{là } f'(t);\quad \text{chi phí biên } C'(x)

# 12-2 :: II :: Vectơ và hệ trục toạ độ trong không gian
Quy tắc hình hộp :: \overrightarrow{AB}+\overrightarrow{AD}+\overrightarrow{AA'}=\overrightarrow{AC'}
Trọng tâm tứ diện :: \overrightarrow{GA}+\overrightarrow{GB}+\overrightarrow{GC}+\overrightarrow{GD}=\overrightarrow{0}
Toạ độ của vectơ :: \overrightarrow{u}=x\overrightarrow{i}+y\overrightarrow{j}+z\overrightarrow{k}\Leftrightarrow\overrightarrow{u}=(x;y;z)
Toạ độ vectơ AB :: \overrightarrow{AB}=\left(x_B-x_A;\ y_B-y_A;\ z_B-z_A\right)
Độ dài vectơ :: |\overrightarrow{u}|=\sqrt{x^2+y^2+z^2}
Toạ độ trung điểm :: I\left(\dfrac{x_A+x_B}{2};\dfrac{y_A+y_B}{2};\dfrac{z_A+z_B}{2}\right)
Toạ độ trọng tâm tam giác :: G\left(\dfrac{x_A+x_B+x_C}{3};\dfrac{y_A+y_B+y_C}{3};\dfrac{z_A+z_B+z_C}{3}\right)
Tích vô hướng :: \overrightarrow{u}\cdot\overrightarrow{v}=xx'+yy'+zz'
Góc giữa hai vectơ :: \cos\left(\overrightarrow{u},\overrightarrow{v}\right)=\dfrac{\overrightarrow{u}\cdot\overrightarrow{v}}{|\overrightarrow{u}|\cdot|\overrightarrow{v}|}
Hai vectơ vuông góc :: \overrightarrow{u}\perp\overrightarrow{v}\Leftrightarrow xx'+yy'+zz'=0
Hai vectơ cùng phương :: \overrightarrow{u}=k\overrightarrow{v}\Leftrightarrow\left[\overrightarrow{u},\overrightarrow{v}\right]=\overrightarrow{0}
Tích có hướng :: \left[\overrightarrow{u},\overrightarrow{v}\right]=\left(\begin{vmatrix}y&z\\ y'&z'\end{vmatrix};\begin{vmatrix}z&x\\ z'&x'\end{vmatrix};\begin{vmatrix}x&y\\ x'&y'\end{vmatrix}\right)
Diện tích tam giác :: S_{ABC}=\dfrac{1}{2}\left|\left[\overrightarrow{AB},\overrightarrow{AC}\right]\right|
Diện tích hình bình hành :: S_{ABCD}=\left|\left[\overrightarrow{AB},\overrightarrow{AD}\right]\right|
Thể tích khối hộp :: V_{ABCD.A'B'C'D'}=\left|\left[\overrightarrow{AB},\overrightarrow{AD}\right]\cdot\overrightarrow{AA'}\right|
Thể tích khối tứ diện :: V_{ABCD}=\dfrac{1}{6}\left|\left[\overrightarrow{AB},\overrightarrow{AC}\right]\cdot\overrightarrow{AD}\right|
Ba vectơ đồng phẳng :: \overrightarrow{u},\overrightarrow{v},\overrightarrow{w}\ \text{đồng phẳng}\Leftrightarrow\left[\overrightarrow{u},\overrightarrow{v}\right]\cdot\overrightarrow{w}=0

# 12-3 :: III :: Các số đặc trưng đo mức độ phân tán của mẫu số liệu ghép nhóm
Khoảng biến thiên :: R=a_{k+1}-a_1
Số trung bình :: \bar{x}=\dfrac{m_1c_1+m_2c_2+\cdots+m_kc_k}{n}
Tứ phân vị thứ nhất :: Q_1=a_p+\dfrac{\frac{n}{4}-\left(m_1+\cdots+m_{p-1}\right)}{m_p}\left(a_{p+1}-a_p\right)
Tứ phân vị thứ ba :: Q_3=a_p+\dfrac{\frac{3n}{4}-\left(m_1+\cdots+m_{p-1}\right)}{m_p}\left(a_{p+1}-a_p\right)
Khoảng tứ phân vị :: \Delta_Q=Q_3-Q_1
Giá trị ngoại lệ :: x<Q_1-1{,}5\,\Delta_Q\quad\text{hoặc}\quad x>Q_3+1{,}5\,\Delta_Q
Phương sai :: s^2=\dfrac{1}{n}\left(m_1c_1^2+m_2c_2^2+\cdots+m_kc_k^2\right)-\bar{x}^2
Độ lệch chuẩn :: s=\sqrt{s^2}
Ý nghĩa :: s\ (\text{hoặc } \Delta_Q)\ \text{càng nhỏ}\Rightarrow\text{số liệu càng đồng đều, ổn định}

# 12-4 :: IV :: Nguyên hàm
Định nghĩa :: F'(x)=f(x)\Rightarrow\int f(x)\,dx=F(x)+C
Tính chất :: \int k\,f(x)\,dx=k\int f(x)\,dx,\qquad \int\left[f(x)\pm g(x)\right]dx=\int f(x)\,dx\pm\int g(x)\,dx
Luỹ thừa :: \int x^\alpha\,dx=\dfrac{x^{\alpha+1}}{\alpha+1}+C\quad(\alpha\ne-1)
Nghịch đảo :: \int\dfrac{1}{x}\,dx=\ln|x|+C
Hàm số mũ :: \int e^x\,dx=e^x+C,\qquad \int a^x\,dx=\dfrac{a^x}{\ln a}+C
Hàm số lượng giác :: \int\sin x\,dx=-\cos x+C,\qquad \int\cos x\,dx=\sin x+C
Hàm 1/cos², 1/sin² :: \int\dfrac{dx}{\cos^2x}=\tan x+C,\qquad \int\dfrac{dx}{\sin^2x}=-\cot x+C
Hàm hợp (ax + b)^α :: \int(ax+b)^\alpha\,dx=\dfrac{1}{a}\cdot\dfrac{(ax+b)^{\alpha+1}}{\alpha+1}+C\quad(\alpha\ne-1)
Hàm hợp 1/(ax + b) :: \int\dfrac{dx}{ax+b}=\dfrac{1}{a}\ln|ax+b|+C
Hàm hợp mũ :: \int e^{ax+b}\,dx=\dfrac{1}{a}e^{ax+b}+C
Hàm hợp lượng giác :: \int\cos(ax+b)\,dx=\dfrac{1}{a}\sin(ax+b)+C,\qquad \int\sin(ax+b)\,dx=-\dfrac{1}{a}\cos(ax+b)+C
Hàm hợp 1/cos²(ax + b) :: \int\dfrac{dx}{\cos^2(ax+b)}=\dfrac{1}{a}\tan(ax+b)+C
Dạng 1/(x² − a²) (tính nhanh) :: \int\dfrac{dx}{x^2-a^2}=\dfrac{1}{2a}\ln\left|\dfrac{x-a}{x+a}\right|+C
Dạng 1/((x − a)(x − b)) (tính nhanh) :: \int\dfrac{dx}{(x-a)(x-b)}=\dfrac{1}{a-b}\ln\left|\dfrac{x-a}{x-b}\right|+C\quad(a\ne b)
Hạ bậc sin², cos² :: \int\sin^2x\,dx=\dfrac{x}{2}-\dfrac{\sin2x}{4}+C,\qquad \int\cos^2x\,dx=\dfrac{x}{2}+\dfrac{\sin2x}{4}+C
Đổi biến (tham khảo) :: \int f\left(u(x)\right)u'(x)\,dx=F\left(u(x)\right)+C

# 12-4t :: IV :: Tích phân
Công thức Newton – Leibniz :: \int\limits_a^b f(x)\,dx=F(x)\Big|_a^b=F(b)-F(a)
Tính chất cận :: \int\limits_a^a f(x)\,dx=0,\qquad \int\limits_a^b f(x)\,dx=-\int\limits_b^a f(x)\,dx
Chèn cận :: \int\limits_a^b f(x)\,dx=\int\limits_a^c f(x)\,dx+\int\limits_c^b f(x)\,dx
Tính chất tuyến tính :: \int\limits_a^b\left[k f(x)\pm g(x)\right]dx=k\int\limits_a^b f(x)\,dx\pm\int\limits_a^b g(x)\,dx
Diện tích hình phẳng (y = f(x), Ox) :: S=\int\limits_a^b\left|f(x)\right|dx
Diện tích giữa hai đồ thị :: S=\int\limits_a^b\left|f(x)-g(x)\right|dx
Thể tích theo diện tích thiết diện :: V=\int\limits_a^b S(x)\,dx
Khối tròn xoay quanh Ox :: V=\pi\int\limits_a^b f^2(x)\,dx
Khối tròn xoay giữa hai đồ thị (f, g cùng dấu) :: V=\pi\int\limits_a^b\left|f^2(x)-g^2(x)\right|dx
Khối tròn xoay quanh Oy :: V=\pi\int\limits_c^d g^2(y)\,dy\quad\left(x=g(y)\right)
Độ dịch chuyển theo vận tốc v(t) :: s=\int\limits_{t_1}^{t_2}v(t)\,dt
Quãng đường đi được :: L=\int\limits_{t_1}^{t_2}\left|v(t)\right|dt
Vận tốc theo gia tốc :: v(t)=v(t_0)+\int\limits_{t_0}^{t}a(u)\,du
Giá trị trung bình của hàm số :: \bar{f}=\dfrac{1}{b-a}\int\limits_a^b f(x)\,dx
Tổng biến thiên của đại lượng :: \int\limits_a^b F'(x)\,dx=F(b)-F(a)
Hàm chẵn, hàm lẻ :: f\ \text{lẻ}:\ \int\limits_{-a}^{a}f(x)\,dx=0;\qquad f\ \text{chẵn}:\ \int\limits_{-a}^{a}f(x)\,dx=2\int\limits_0^a f(x)\,dx
Diện tích viên phân parabol (tính nhanh) :: S=\dfrac{2}{3}\cdot\text{đáy}\cdot\text{chiều cao}

# 12-5 :: V :: Phương pháp toạ độ trong không gian
Phương trình tổng quát mặt phẳng :: Ax+By+Cz+D=0,\quad \overrightarrow{n}=(A;B;C)\ne\overrightarrow{0}
Mặt phẳng qua M₀ có vectơ pháp tuyến n :: A(x-x_0)+B(y-y_0)+C(z-z_0)=0
Vectơ pháp tuyến từ hai vectơ chỉ phương :: \overrightarrow{n}=\left[\overrightarrow{u},\overrightarrow{v}\right]
Phương trình mặt phẳng theo đoạn chắn :: \dfrac{x}{a}+\dfrac{y}{b}+\dfrac{z}{c}=1\quad(abc\ne0)
Khoảng cách từ điểm đến mặt phẳng :: d\left(M,(P)\right)=\dfrac{\left|Ax_0+By_0+Cz_0+D\right|}{\sqrt{A^2+B^2+C^2}}
Khoảng cách hai mặt phẳng song song :: d\left((P),(Q)\right)=\dfrac{\left|D-D'\right|}{\sqrt{A^2+B^2+C^2}}
Hai mặt phẳng vuông góc :: (P)\perp(Q)\Leftrightarrow\overrightarrow{n}_1\cdot\overrightarrow{n}_2=0
Phương trình tham số đường thẳng :: \begin{cases}x=x_0+at\\ y=y_0+bt\\ z=z_0+ct\end{cases}\quad(t\in\mathbb{R})
Phương trình chính tắc :: \dfrac{x-x_0}{a}=\dfrac{y-y_0}{b}=\dfrac{z-z_0}{c}\quad(abc\ne0)
Góc giữa hai đường thẳng :: \cos\left(\Delta_1,\Delta_2\right)=\dfrac{\left|\overrightarrow{u}_1\cdot\overrightarrow{u}_2\right|}{|\overrightarrow{u}_1|\cdot|\overrightarrow{u}_2|}
Góc giữa đường thẳng và mặt phẳng :: \sin\left(\Delta,(P)\right)=\dfrac{\left|\overrightarrow{u}\cdot\overrightarrow{n}\right|}{|\overrightarrow{u}|\cdot|\overrightarrow{n}|}
Góc giữa hai mặt phẳng :: \cos\left((P),(Q)\right)=\dfrac{\left|\overrightarrow{n}_1\cdot\overrightarrow{n}_2\right|}{|\overrightarrow{n}_1|\cdot|\overrightarrow{n}_2|}
Khoảng cách từ điểm đến đường thẳng :: d(M,\Delta)=\dfrac{\left|\left[\overrightarrow{AM},\overrightarrow{u}\right]\right|}{|\overrightarrow{u}|},\quad A\in\Delta
Khoảng cách hai đường thẳng chéo nhau :: d\left(\Delta_1,\Delta_2\right)=\dfrac{\left|\left[\overrightarrow{u}_1,\overrightarrow{u}_2\right]\cdot\overrightarrow{M_1M_2}\right|}{\left|\left[\overrightarrow{u}_1,\overrightarrow{u}_2\right]\right|}
Hình chiếu của M lên (P) (tính nhanh) :: H=M-t\,\overrightarrow{n},\quad t=\dfrac{Ax_0+By_0+Cz_0+D}{A^2+B^2+C^2}
Phương trình mặt cầu :: (x-a)^2+(y-b)^2+(z-c)^2=R^2
Mặt cầu dạng khai triển :: x^2+y^2+z^2-2ax-2by-2cz+d=0,\quad R=\sqrt{a^2+b^2+c^2-d}
Mặt phẳng tiếp xúc mặt cầu :: d\left(I,(P)\right)=R
Mặt phẳng cắt mặt cầu :: r=\sqrt{R^2-d^2},\quad d=d\left(I,(P)\right)<R

# 12-6 :: VI :: Xác suất có điều kiện
Xác suất có điều kiện :: P(A\mid B)=\dfrac{P(AB)}{P(B)}\quad\left(P(B)>0\right)
Tính theo số phần tử :: P(A\mid B)=\dfrac{n(AB)}{n(B)}
Công thức nhân xác suất :: P(AB)=P(B)\cdot P(A\mid B)=P(A)\cdot P(B\mid A)
Hai biến cố độc lập :: A,B\ \text{độc lập}\Leftrightarrow P(A\mid B)=P(A)
Biến cố đối có điều kiện :: P\left(\overline{A}\mid B\right)=1-P(A\mid B)
Công thức xác suất toàn phần :: P(A)=P(B)\cdot P(A\mid B)+P\left(\overline{B}\right)\cdot P\left(A\mid\overline{B}\right)
Công thức Bayes :: P(B\mid A)=\dfrac{P(B)\cdot P(A\mid B)}{P(B)\cdot P(A\mid B)+P\left(\overline{B}\right)\cdot P\left(A\mid\overline{B}\right)}
Toàn phần (hệ đầy đủ B₁, …, Bₙ) :: P(A)=\sum\limits_{i=1}^{n}P(B_i)\,P(A\mid B_i)
Bayes tổng quát :: P(B_k\mid A)=\dfrac{P(B_k)\,P(A\mid B_k)}{\sum\limits_{i=1}^{n}P(B_i)\,P(A\mid B_i)}
`;function v(c){const i=[];for(const h of c.split(`
`)){const n=h.trim();if(!n)continue;if(n.startsWith("#")){const[x,s,y]=n.slice(1).split("::").map(p=>p.trim());i.push({id:x,so:s,ten:y,the:[]});continue}const d=n.indexOf("::"),e=i[i.length-1];d<0||!e||e.the.push({ten:n.slice(0,d).trim(),tex:n.slice(d+2).trim()})}return i}const q={10:v(G),11:v(N),12:v(K)},T=[10,11,12],D=new Map;function z(c){const i=D.get(c);if(i)return i;let h;try{h=S.default.renderToString("\\displaystyle "+H.chuanHienThi(c),{throwOnError:!0,strict:"ignore",output:"html"})}catch{h='<span class="kb-ct-err">Công thức lỗi</span>'}return D.set(c,h),h}function R(c,i){const h=c.map(n=>`${n.ten}: $\\displaystyle ${n.tex}$`);return(i?[i,...h]:h).join(`

`)}function Q(c,i){const h=I.useDocumentStore.getState().activePage();P.createTextBox({...P.defaultTextBoxData(h),text:R(c,i)})}const w=[1,1.2,1.45];function V(){const{lop:c,chuong:i,n:h}=A.useCtStore(),[n,d]=g.useState(c),[e,x]=g.useState(""),[s,y]=g.useState(0),[p,O]=g.useState(null),[f,$]=g.useState(!1),o=g.useRef(null),B=k.useBarDrag(null);g.useEffect(()=>{d(c),x(""),window.setTimeout(()=>{const t=i?o.current?.querySelector(`[data-ch="${i}"]`):null;t&&o.current?o.current.scrollTop=t.offsetTop-6:o.current&&(o.current.scrollTop=0)},30)},[h]);const u=C.foldVn(e).split(" ").filter(Boolean),L=g.useMemo(()=>(u.length?T.flatMap(r=>q[r].map(b=>({lop:r,ch:b}))):q[n].map(r=>({lop:n,ch:r}))).map(r=>({...r,the:u.length?r.ch.the.filter(b=>u.every(_=>C.foldVn(`${b.ten} ${r.ch.ten}`).includes(_))):r.ch.the})).filter(r=>r.the.length>0),[n,e]),j=t=>{const r=o.current?.querySelector(`[data-ch="${t}"]`);r&&o.current&&o.current.scrollTo({top:r.offsetTop-6,behavior:"smooth"})};return a.jsxs("div",{className:`kb-ct${f?" is-full":""}`,style:f?void 0:{left:`calc(50% - min(470px, 47vw) + ${B.off.x}px)`,top:12+B.off.y,"--ct-z":w[s]},onPointerDown:t=>t.stopPropagation(),role:"dialog","aria-label":"Bảng công thức Toán",children:[a.jsxs("div",{className:"kb-ct-head",children:[!f&&a.jsx(k.Grip,{onPointerDown:B.grip}),a.jsx("b",{className:"kb-ct-title",children:"Bảng công thức Toán"}),a.jsx("div",{className:"kb-ct-tabs",role:"tablist",children:T.map(t=>a.jsxs("button",{role:"tab","aria-selected":n===t&&!u.length,className:n===t&&!u.length?"is-on":"",onClick:()=>(d(t),x(""),o.current&&(o.current.scrollTop=0)),children:["Toán ",t]},t))}),a.jsx("input",{className:"kb-ct-q",value:e,enterKeyHint:"search",placeholder:"🔍 Tìm công thức (gõ không dấu)…",onChange:t=>x(t.target.value),onKeyDown:t=>t.key==="Escape"&&e&&(t.stopPropagation(),x(""))}),a.jsxs("button",{className:"kb-ct-ib",title:"Cỡ chữ công thức",onClick:()=>y(t=>(t+1)%w.length),children:["A",s?"+".repeat(s):""]}),a.jsx("button",{className:"kb-ct-ib",title:f?"Thu nhỏ":"Toàn khung bảng (chiếu)",onClick:()=>$(t=>!t),children:f?"🗗":"⛶"}),a.jsx("button",{className:"kb-ct-ib",title:"Đóng",onClick:A.closeCongThuc,children:"✕"})]}),!u.length&&a.jsx("div",{className:"kb-ct-chips",children:q[n].map(t=>a.jsxs("button",{onClick:()=>j(t.id),title:`Chương ${t.so}. ${t.ten}`,children:[a.jsx("i",{children:t.so}),t.ten]},t.id))}),a.jsxs("div",{className:"kb-ct-body",ref:o,style:f?{"--ct-z":w[s]}:void 0,children:[L.map(({lop:t,ch:r,the:b})=>a.jsxs("section",{"data-ch":r.id,className:"kb-ct-ch",children:[a.jsxs("header",{className:"kb-ct-bar",children:[a.jsxs("span",{className:"kb-ct-lop",children:["Toán ",t]}),a.jsxs("b",{children:["Chương ",r.so,". ",r.ten]}),a.jsx("button",{title:"Chèn cả chương lên bảng (khung chữ có công thức)",onClick:()=>Q(b,`Toán ${t} · Chương ${r.so}. ${r.ten}`),children:"＋ Chèn chương"})]}),a.jsx("div",{className:"kb-ct-grid",children:b.map((_,F)=>{const m=`${r.id}:${F}`;return a.jsxs("div",{className:`kb-ct-card${p===m?" is-big":""}`,onClick:()=>O(p===m?null:m),title:"Chạm để phóng to / thu nhỏ",children:[a.jsx("div",{className:"kb-ct-name",children:_.ten}),a.jsx("div",{className:"kb-ct-f",dangerouslySetInnerHTML:{__html:z(_.tex)}}),a.jsx("button",{className:"kb-ct-add",title:"Chèn công thức này lên bảng",onClick:X=>(X.stopPropagation(),Q([_])),children:"＋"})]},m)})})]},r.id)),!L.length&&a.jsx("div",{className:"kb-ct-empty",children:'Không tìm thấy công thức phù hợp. Thử "dao ham", "tich phan", "bayes", "mat cau", "log"…'}),a.jsx("div",{className:"kb-ct-foot",children:"Theo SGK Kết nối tri thức (GDPT 2018). Chạm thẻ để phóng to khi chiếu · ＋ để chèn lên bảng (nhấp đúp khung chữ để sửa)."})]})]})}M.providePack("congthuc",{CongThucWin:V},"20261206154935-4137fe")})(KBoardCore.npm.react$jsx$runtime,KBoardCore.npm.react,KBoardCore.m.vendor$katexGlobal,KBoardCore.m.utils$mathNormalize,KBoardCore.m.congthuc$ctCore,KBoardCore.m.subjects$subjectStore,KBoardCore.m.engine$questionInsert,KBoardCore.m.store$documentStore,KBoardCore.m.components$barParts,KBoardCore.m.packs$registry);
//# sourceMappingURL=kboard-congthuc.js.map
