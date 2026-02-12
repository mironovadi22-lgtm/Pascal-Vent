import a from "../assets/DEDic.png";
import b from "../assets/2.png";
import d from "../assets/3.png";
import e from "../assets/4.png";
import f from "../assets/67.png";
import h from "../assets/6.png";
import i from "../assets/7.png";
import j from "../assets/8.png";

const FuComponent = () => {
  const items = [
    { image: a, span: "от 100 000 ₽", text: "Квартиры и офисы" },
    { image: b, span: "от 100 000 ₽", text: "Магазины и ТЦ" },
    { image: d, span: "от 150 000 ₽", text: "Фитнес центры" },
    { image: e, span: "от 150 000 ₽", text: "Бассейны" },
    { image: f, span: "от 200 000 ₽", text: "Загородные дома, коттеджи, таунхаусы" },
    { image: h, span: "от 200 000 ₽", text: "Рестораны, кафе, бары" },
    { image: i, span: "от 200 000 ₽", text: "Стоматологии, клиники" },
    { image: j, span: "от 100 000 ₽", text: "Салоны красоты, СПА" },
  ];

  return (
    <div className="px-6 py-12 max-w-[1440px] mx-auto">
      <h1 className="text-4xl md:text-5xl font-semibold text-[#495E4C] mb-12 text-center md:text-left">
        Комплексное решение по монтажу <br /> и вентиляции под ключ
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {items.map((item, index) => (
          <div
            key={index}
            className="bg-white rounded-[25px] shadow-2xl overflow-hidden relative"
          >
            <img
              src={item.image}
              alt={item.text}
              className="w-full h-[140px] object-cover"
            />
            <p className="bg-[#D9FADD] absolute left-0 top-3 w-[119px] text-center rounded-tr-[10px] rounded-br-[10px] font-semibold text-sm">
              {item.span}
            </p>
            <p className="text-[#78C081] text-lg p-4">{item.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FuComponent;
