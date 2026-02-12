import airIcon from "../assets/air.png";
import groupIcon from "../assets/Group.png";
import aaaIcon from "../assets/aaa.png";
import bbbIcon from "../assets/bbb.png";
import ccIcon from "../assets/cc.png";
import ddIcon from "../assets/dd.png";
import eeIcon from "../assets/ee.png";
import ffIcon from "../assets/ff.png";
import hfImg from "../assets/hf.png";

const AsoComponent = () => {
  return (
    <div className="px-6 py-12 max-w-[1440px] mx-auto flex flex-col lg:flex-row gap-30">
     
      <div className="flex-1 w-444px">
        <h1 className="font-semibold text-5xl md:text-7xl capitalize text-[#495E4C] mb-13">
          Предоставляемые Услуги
        </h1>
        <p className="font-normal text-lg md:text-xl text-[#848484] mb-8">
          При разработке проекта предложим техническое решение оптимальное по
          соотношению цены и качества, оно идеально впишется в ваш дизайн, а
          также будет учитывать все ваши пожелания.
        </p>
        <p className="font-normal text-lg md:text-xl text-[#848484] mb-8">
          Монтаж выполняется опытными бригадами с соблюдением всех действующих
          технических норм, правил безопасности и строго по согласованному
          проекту.
        </p>
        <p className="font-normal text-lg md:text-xl text-[#848484] mb-8">
          Одинаково эффективно выполняем проектирование и монтаж на объектах
          любой сложности – от небольшой квартиры, до объектов со сложными
          технологическими процессами на основе действующей нормативной
          документации.
        </p>
      </div>

     
        
        <div className="bg-[#D9FADD] rounded-[65px] w-full max-w-[676px] h-[655px] flex justify-between p-8">
          <div className="flex flex-col justify-between">
            <p className="flex items-center text-[#495D4C] mb-3">
              <img src={aaaIcon} alt="Проектирование" className="w-[34px] h-[34px] mr-4" />
              Проектирование систем вентиляции любой сложности
            </p>
            <p className="flex items-center text-[#495D4C] mb-3">
              <img src={bbbIcon} alt="Монтаж приточной вентиляции" className="w-[34px] h-[34px] mr-4" />
              Монтаж приточной вентиляции
            </p>
            <p className="flex items-center text-[#495D4C] mb-3">
              <img src={ccIcon} alt="Монтаж вытяжной вентиляции" className="w-[34px] h-[34px] mr-4" />
              Монтаж вытяжной вентиляции
            </p>
            <p className="flex items-center text-[#495D4C] mb-3">
              <img src={ddIcon} alt="Монтаж вентиляции с увлажнением" className="w-[34px] h-[34px] mr-4" />
              Монтаж вентиляции с увлажнением воздуха
            </p>
            <p className="flex items-center text-[#495D4C] mb-3">
              <img src={eeIcon} alt="Монтаж вентиляции с рекуператором" className="w-[34px] h-[34px] mr-4" />
              Монтаж вентиляции с рекуператором
            </p>
            <p className="flex items-center text-[#495D4C]">
              <img src={ffIcon} alt="Монтаж вентиляции с осушением" className="w-[34px] h-[34px] mr-4" />
              Монтаж вентиляции с осушением для бассейна
            </p>
          </div>

        </div>
      
    </div>
  );
};

export default AsoComponent;

