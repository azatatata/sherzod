'use client';
import React, { useState } from 'react';
import Header from '@/components/common/Header';
import Button from '@/components/ui/Button';

const HomePage = () => {
  const [selectedFilters, setSelectedFilters] = useState({
    manufacturer: '',
    model: '',
    engine: ''
  });

  const handleFilterChange = (filterType, value) => {
    setSelectedFilters(prev => ({
      ...prev,
      [filterType]: value
    }));
  };

  const carData = [
    {
      id: 1,
      name: "Mazda CX-5 2025",
      specs: "2.5 л., 155 л.с.",
      price: "2 450 000 ₽",
      image: "/images/img_image.png",
      features: [
        { icon: "/images/img_vector_gray_900.svg", text: "Без пробега" },
        { icon: "/images/img_vector_gray_900_18x18.svg", text: "Бензин" },
        { icon: "/images/img_vector_gray_900_18x12.svg", text: "Авто" }
      ]
    },
    {
      id: 2,
      name: "Mazda CX-5 2025", 
      specs: "2.5 л., 155 л.с.",
      price: "2 450 000 ₽",
      image: "/images/img_image.png",
      features: [
        { icon: "/images/img_vector_gray_900.svg", text: "Без пробега" },
        { icon: "/images/img_vector_gray_900_18x18.svg", text: "Бензин" },
        { icon: "/images/img_vector_gray_900_18x12.svg", text: "Авто" }
      ]
    },
    {
      id: 3,
      name: "Mazda CX-5 2025",
      specs: "2.5 л., 155 л.с.", 
      price: "2 450 000 ₽",
      image: "/images/img_image.png",
      features: [
        { icon: "/images/img_vector_gray_900.svg", text: "Без пробега" },
        { icon: "/images/img_vector_gray_900_18x18.svg", text: "Бензин" },
        { icon: "/images/img_vector_gray_900_18x12.svg", text: "Авто" }
      ]
    },
    {
      id: 4,
      name: "Mazda CX-5 2025",
      specs: "2.5 л., 155 л.с.",
      price: "2 450 000 ₽", 
      image: "/images/img_image.png",
      features: [
        { icon: "/images/img_vector_gray_900.svg", text: "Без пробега" },
        { icon: "/images/img_vector_gray_900_18x18.svg", text: "Бензин" },
        { icon: "/images/img_vector_gray_900_18x12.svg", text: "Авто" }
      ]
    }
  ];

  const manufacturers = [
    { name: "Hyundai", logo: "/images/img_logo.svg" },
    { name: "Kia", logo: "/images/img_logo_black_900_01.svg" },
    { name: "Audi", logo: "/images/img_logo_black_900_01_80x150.svg" },
    { name: "Volkswagen", logo: "/images/img_logo_80x150.svg" },
    { name: "BMW", logo: "/images/img_logo_1.svg" }
  ];

  const carTypes = [
    { name: "Седаны", image: "/images/img_.png", count: "100 авто" },
    { name: "Внедорожники", image: "/images/img__0x0.png", count: "100 авто" },
    { name: "CUV", image: "/images/img__1.png", count: "100 авто" }
  ];

  const testimonials = [
    {
      id: 1,
      title: "Спасибо, братухи",
      text: "Никогда не думал, что заказ автомобиля будет настолько простым и удобным. От предоплаты до получения прошло всего лишь 45 дней! Жена и дети довольны, особенно с такими ценниками на китайцев с их качеством",
      author: "Шерзод \"Тигр\"\nМирзахамдамов",
      car: "Hyundai Palisade\n2022",
      avatar: "/images/img_team3_150x150_jpg.png"
    },
    {
      id: 2,
      title: "Спасибо, братухи",
      text: "Никогда не думал, что заказ автомобиля будет настолько простым и удобным. От предоплаты до получения прошло всего лишь 45 дней! Жена и дети довольны, особенно с такими ценниками на китайцев с их качеством",
      author: "Шерзод \"Тигр\"\nМирзахамдамов", 
      car: "Hyundai Palisade\n2022",
      avatar: "/images/img_team3_150x150_jpg.png"
    },
    {
      id: 3,
      title: "Спасибо, братухи",
      text: "Никогда не думал, что заказ автомобиля будет настолько простым и удобным. От предоплаты до получения прошло всего лишь 45 дней! Жена и дети довольны, особенно с такими ценниками на китайцев с их качеством",
      author: "Шерзод \"Тигр\"\nМирзахамдамов",
      car: "Hyundai Palisade\n2022", 
      avatar: "/images/img_team3_150x150_jpg.png"
    }
  ];

  const teamMembers = [
    { name: "Иван Роднов", role: "Менеджер по продажам", image: "/images/img_team1_jpg.png" },
    { name: "Борис Мясников", role: "Менеджер по продажам", image: "/images/img_team1_jpg_300x300.png" },
    { name: "Иван Роднов", role: "Менеджер по продажам", image: "/images/img_team1_jpg.png" },
    { name: "Борис Мясников", role: "Менеджер по продажам", image: "/images/img_team1_jpg_300x300.png" }
  ];

  const whyUsFeatures = [
    {
      icon: "/images/img_vector_white_a700.svg",
      title: "Лично контролируем каждый этап",
      description: "Здесь будет текст о том, какие мы пиздатые и умные и охуенные пацаны приблизительно на три абзаца"
    },
    {
      icon: "/images/img_vector_white_a700_50x50.svg", 
      title: "Гарантируем цену и то, что она не увеличится",
      description: "Здесь будет текст о том, какие мы пиздатые и умные и охуенные пацаны приблизительно на три абзаца"
    },
    {
      icon: "/images/img_icon_white_a700.svg",
      title: "Находимся на связи\nс вами каждый день",
      description: "Здесь будет текст о том, какие мы пиздатые и умные и охуенные пацаны приблизительно на три абзаца"
    },
    {
      icon: "/images/img_vector_50x50.svg",
      title: "Прямые поставки авто,\nбез участия третьих лиц", 
      description: "Здесь будет текст о том, какие мы пиздатые и умные и охуенные пацаны приблизительно на три абзаца"
    }
  ];

  return (
    <div className="w-full bg-figma-white flex flex-col gap-figma-2xl sm:gap-figma-3xl lg:gap-[96px] justify-start items-center">
      {/* Hero Section */}
      <section className="w-full relative overflow-hidden">
        <div className="absolute inset-0 bg-hero-shape" />
        <div className="relative z-10 bg-figma-hero">
          <Header />
          <div className="w-full flex flex-col justify-center items-center px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16">
            <div className="w-full container-figma flex flex-col gap-6 sm:gap-8 lg:gap-12 justify-start items-center">
              {/* Hero Title */}
              <h1 className="text-3xl sm:text-5xl lg:text-figma-4xl font-gilroy font-medium leading-tight text-center text-figma-primary max-w-4xl">
                Автомобили под заказ<br />из Южной Кореи и Китая
              </h1>
              
              {/* Search Filters */}
              <div className="w-full max-w-4xl flex flex-col gap-4 sm:gap-0 sm:flex-row justify-center items-stretch border border-figma-medium rounded-figma-2xl bg-figma-white p-2">
                {/* Manufacturer Filter */}
                <div className="flex-1 flex flex-row justify-between items-center px-4 sm:px-6 py-3 sm:py-4 min-h-[48px]">
                  <span className="text-sm sm:text-base lg:text-figma-lg font-inter font-normal text-figma-primary">
                    Производитель
                  </span>
                  <div className="w-2 h-2 border-t-2 border-l-2 border-figma-primary transform rotate-45 -translate-y-1" />
                </div>
                
                {/* Divider */}
                <div className="hidden sm:block w-px bg-figma-medium self-stretch my-2" />
                
                {/* Model Filter */}
                <div className="flex-1 flex flex-row justify-between items-center px-4 sm:px-6 py-3 sm:py-4 min-h-[48px]">
                  <span className="text-sm sm:text-base lg:text-figma-lg font-inter font-normal text-figma-primary">
                    Модель
                  </span>
                  <div className="w-2 h-2 border-t-2 border-l-2 border-figma-primary transform rotate-45 -translate-y-1" />
                </div>
                
                {/* Divider */}
                <div className="hidden sm:block w-px bg-figma-medium self-stretch my-2" />
                
                {/* Engine Filter */}
                <div className="flex-1 flex flex-row justify-between items-center px-4 sm:px-6 py-3 sm:py-4 min-h-[48px]">
                  <span className="text-sm sm:text-base lg:text-figma-lg font-inter font-normal text-figma-primary">
                    Двигатель
                  </span>
                  <div className="w-2 h-2 border-t-2 border-l-2 border-figma-primary transform rotate-45 -translate-y-1" />
                </div>
                
                {/* Divider */}
                <div className="hidden sm:block w-px bg-figma-medium self-stretch my-2" />
                
                {/* Search Button */}
                <div className="flex-shrink-0">
                  <Button
                    variant="primary"
                    leftImage={{
                      src: "/images/img_icon.svg",
                      width: 16,
                      height: 16
                    }}
                    onClick={() => {}}
                    className="w-full sm:w-auto text-sm sm:text-base lg:text-figma-lg font-inter font-medium text-center text-figma-white bg-figma-blue rounded-figma-xl py-3 sm:py-4 px-6 sm:px-8 gap-2 hover:bg-opacity-90 transition-all duration-200"
                  >
                    Поиск
                  </Button>
                </div>
              </div>
              
              {/* Hero Car Image */}
              <div className="w-full flex justify-center items-center mt-4 sm:mt-8 lg:mt-12">
                <div className="w-full max-w-xs sm:max-w-lg lg:max-w-4xl">
                  <img 
                    src="/images/img_car_image.png" 
                    alt="Car" 
                    className="w-full h-auto object-contain"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Hot Deals Section */}
      <section className="w-full container-figma flex flex-col gap-figma-md sm:gap-[22px] lg:gap-figma-xl justify-start items-center">
        <div className="w-full flex flex-row justify-center items-start">
          <h2 className="text-figma-2xl sm:text-[33px] lg:text-figma-3xl font-gilroy font-medium leading-[26px] sm:leading-[39px] lg:leading-[53px] text-left text-figma-primary self-center">
            Горячие предложения
          </h2>
          <div className="flex flex-row justify-end items-start flex-1 mt-[8px] sm:mt-[12px] lg:mt-[16px]">
            <span className="text-figma-base sm:text-[14px] lg:text-figma-lg font-inter-tight font-medium leading-[16px] sm:leading-[17px] lg:leading-[19px] text-right text-figma-primary self-center">
              Смотреть все
            </span>
            <div className="flex flex-col justify-start items-center bg-figma-primary rounded-figma-xs p-[2px] sm:p-[4px] ml-[2px] sm:ml-[4px]">
              <img 
                src="/images/img_vector.svg" 
                alt="Arrow" 
                className="w-[3px] sm:w-[6px] h-[3px] sm:h-[6px]"
              />
            </div>
          </div>
        </div>
        {/* Car Cards Grid */}
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[19px] sm:gap-[28px] lg:gap-[38px]">
          {carData?.map((car) => (
            <div key={car?.id} className="flex flex-col gap-figma-md sm:gap-[21px] lg:gap-[28px] justify-start items-center w-full max-w-[346px] mx-auto border border-figma-light rounded-figma-4xl bg-figma-white">
              <img 
                src={car?.image} 
                alt={car?.name}
                className="w-full h-[109px] sm:h-[163px] lg:h-[218px] object-cover rounded-t-[50px]"
              />
              <div className="flex flex-col gap-[7px] sm:gap-figma-sm lg:gap-figma-md justify-start items-center w-full px-figma-md sm:px-[22px] lg:px-figma-xl pb-figma-md sm:pb-[21px] lg:pb-[28px]">
                <div className="flex flex-col justify-start items-start w-full">
                  <h3 className="text-figma-lg sm:text-[17px] lg:text-figma-xl font-inter-tight font-medium leading-[18px] sm:leading-[21px] lg:leading-[25px] text-left text-figma-primary">
                    {car?.name}
                  </h3>
                  <p className="text-figma-sm sm:text-figma-base lg:text-figma-lg font-inter font-normal leading-[14px] sm:leading-[16px] lg:leading-[19px] text-left text-figma-primary">
                    {car?.specs}
                  </p>
                </div>
                <div className="flex flex-row gap-figma-xs sm:gap-[7px] lg:gap-figma-sm justify-start items-center w-full">
                  {car?.features?.map((feature, index) => (
                    <div key={index} className="flex flex-col gap-figma-xs sm:gap-[9px] lg:gap-[12px] justify-start items-center bg-figma-gray-100 rounded-figma-md p-[7px] sm:p-figma-sm lg:p-figma-md flex-1">
                      <img 
                        src={feature?.icon} 
                        alt={feature?.text}
                        className="w-[9px] sm:w-[13px] lg:w-[18px] h-[9px] sm:h-[13px] lg:h-[18px]"
                      />
                      <span className="text-figma-xs sm:text-figma-sm lg:text-[12px] font-inter font-normal leading-[11px] sm:leading-[13px] lg:leading-[15px] text-center text-figma-primary">
                        {feature?.text}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="flex flex-row gap-[3px] sm:gap-[4px] lg:gap-figma-xs justify-start items-center w-full">
                  <button className="text-figma-lg sm:text-[17px] lg:text-figma-xl font-inter-tight font-medium leading-[18px] sm:leading-[21px] lg:leading-[25px] text-left text-figma-primary border border-figma-medium rounded-figma-md p-figma-xs sm:p-[9px] lg:p-[12px] flex-1">
                    {car?.price}
                  </button>
                  <Button
                    variant="primary"
                    rightImage={{
                      src: "/images/img_arrowright.svg",
                      width: 10,
                      height: 10
                    }}
                    onClick={() => {}}
                    className="text-figma-sm sm:text-figma-base lg:text-figma-lg font-inter font-normal text-left text-figma-white rounded-figma-xl py-[7px] sm:py-figma-sm lg:py-figma-md px-[12px] sm:px-[18px] lg:px-figma-xl flex-1 gap-[2px] sm:gap-[3px] lg:gap-[4px]"
                  >
                    Подробнее
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Statistics Section */}
      <section className="w-full bg-stats-shape py-figma-md sm:py-[37px] lg:py-figma-2xl px-figma-md sm:px-[37px] lg:px-figma-2xl">
        <div className="w-full container-figma flex flex-col sm:flex-row justify-center items-center gap-figma-lg sm:gap-[42px] lg:gap-[56px]">
          <div className="flex flex-col justify-start items-start">
            <h3 className="text-figma-2xl sm:text-[33px] lg:text-figma-3xl font-gilroy font-medium leading-[26px] sm:leading-[39px] lg:leading-[53px] text-center text-figma-white ml-[7px] sm:ml-figma-sm lg:ml-figma-md">
              1279
            </h3>
            <p className="text-figma-sm sm:text-figma-base lg:text-figma-lg font-inter font-normal leading-[14px] sm:leading-[16px] lg:leading-[19px] text-center text-figma-white">
              АВТОМОБИЛЕЙ
            </p>
          </div>
          <div className="flex flex-col justify-start items-center px-figma-lg sm:px-[42px] lg:px-[56px] flex-1">
            <h3 className="text-figma-2xl sm:text-[33px] lg:text-figma-3xl font-gilroy font-medium leading-[26px] sm:leading-[39px] lg:leading-[53px] text-center text-figma-white">
              212
            </h3>
            <p className="text-figma-sm sm:text-figma-base lg:text-figma-lg font-inter font-normal leading-[14px] sm:leading-[16px] lg:leading-[19px] text-center text-figma-white">
              СДЕЛОК СОВЕРШЕНО
            </p>
          </div>
          <div className="flex flex-col gap-[4px] sm:gap-figma-xs lg:gap-[8px] justify-start items-start px-[59px] sm:px-[88px] lg:px-[118px] flex-1">
            <h3 className="text-figma-2xl sm:text-[33px] lg:text-figma-3xl font-gilroy font-medium leading-[26px] sm:leading-[39px] lg:leading-[53px] text-center text-figma-white ml-[3px] sm:ml-[4px] lg:ml-figma-xs">
              30%
            </h3>
            <p className="text-figma-sm sm:text-figma-base lg:text-figma-lg font-inter font-normal leading-[14px] sm:leading-[16px] lg:leading-[19px] text-center text-figma-white mb-[3px] sm:mb-[4px] lg:ml-figma-xs">
              ПРЕДОПЛАТА
            </p>
          </div>
          <div className="flex flex-col justify-start items-end w-[20%]">
            <h3 className="text-figma-2xl sm:text-[33px] lg:text-figma-3xl font-gilroy font-medium leading-[26px] sm:leading-[39px] lg:leading-[53px] text-center text-figma-white mr-[18px] sm:mr-[27px] lg:mr-[36px]">
              60
            </h3>
            <p className="text-figma-sm sm:text-figma-base lg:text-figma-lg font-inter font-normal leading-[15px] sm:leading-[17px] lg:leading-figma-lg text-center text-figma-white w-[52%]">
              ДНЕЙ ДОСТАВКА
            </p>
          </div>
        </div>
      </section>

      {/* Manufacturers Section */}
      <section className="w-full container-figma flex flex-col gap-[12px] sm:gap-[18px] lg:gap-figma-xl justify-start items-center">
        <div className="w-full flex flex-row justify-center items-start">
          <h2 className="text-figma-2xl sm:text-[33px] lg:text-figma-3xl font-gilroy font-medium leading-[26px] sm:leading-[39px] lg:leading-[53px] text-left text-figma-secondary self-center">
            Производители
          </h2>
          <div className="flex flex-row justify-end items-start flex-1 mt-[8px] sm:mt-[12px] lg:mt-[16px]">
            <span className="text-figma-sm sm:text-figma-base lg:text-figma-lg font-inter-tight font-medium leading-[14px] sm:leading-[16px] lg:leading-[19px] text-right text-figma-secondary self-center">
              Смотреть все
            </span>
            <img 
              src="/images/img_vector_black_900_01.svg" 
              alt="Arrow" 
              className="w-figma-xs sm:w-[9px] lg:w-[12px] h-figma-xs sm:h-[9px] lg:h-[12px] ml-figma-xs sm:ml-[7px] lg:ml-figma-sm"
            />
          </div>
        </div>
        <div className="w-full grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-figma-md sm:gap-[22px] lg:gap-figma-xl">
          {manufacturers?.map((manufacturer, index) => (
            <div key={index} className="flex flex-col gap-figma-sm sm:gap-figma-md lg:gap-figma-lg justify-start items-center border border-figma-gray rounded-figma-4xl bg-figma-white p-figma-xl sm:p-[45px] lg:p-[60px]">
              <img 
                src={manufacturer?.logo} 
                alt={manufacturer?.name}
                className="w-full max-w-[77px] sm:max-w-[115px] lg:max-w-[154px] h-[40px] sm:h-[60px] lg:h-[80px] object-contain"
              />
              <span className="text-figma-sm sm:text-figma-base lg:text-figma-lg font-inter font-normal leading-[14px] sm:leading-[16px] lg:leading-[19px] text-center text-figma-secondary">
                {manufacturer?.name}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Car Types Section */}
      <section className="w-full container-figma flex flex-col gap-[12px] sm:gap-[18px] lg:gap-figma-xl justify-start items-start">
        <h2 className="text-figma-2xl sm:text-[33px] lg:text-figma-3xl font-gilroy font-medium leading-[26px] sm:leading-[39px] lg:leading-[53px] text-left text-figma-secondary">
          Найти авто по типу
        </h2>
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[15px] sm:gap-[22px] lg:gap-[30px]">
          {carTypes?.map((type, index) => (
            <div key={index} className="flex flex-row justify-start items-center w-full max-w-[480px] rounded-figma-4xl bg-figma-white bg-figma-car-type p-[15px] sm:p-[22px] lg:p-[30px]">
              <div className="flex flex-col gap-[92px] sm:gap-[138px] lg:gap-[184px] justify-start items-center w-[22%] py-[14px] sm:py-[21px] lg:py-[28px]">
                <h3 className="text-[15px] sm:text-[17px] lg:text-[20px] font-inter-tight font-medium leading-[15px] sm:leading-[18px] lg:leading-[21px] text-left text-figma-white shadow-[0px_0px_7px_#0000007f]">
                  {type?.name}
                </h3>
                <button className="text-[11px] sm:text-[13px] lg:text-[15px] font-inter font-normal leading-[14px] sm:leading-[16px] lg:leading-[19px] text-left text-figma-primary bg-figma-gray-100 rounded-figma-md p-[2px] sm:p-[3px] lg:p-[4px] px-[7px] sm:px-[10px] lg:px-[14px] w-full">
                  {type?.count}
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Consultation Section */}
      <section className="w-full container-figma flex flex-row justify-between items-center">
        <img 
          src="/images/img_img.png" 
          alt="Consultation" 
          className="w-full max-w-[355px] sm:max-w-[532px] lg:max-w-[710px] h-[276px] sm:h-[414px] lg:h-[552px] object-cover rounded-figma-4xl"
        />
        <div className="flex flex-col gap-[20px] sm:gap-[30px] lg:gap-[40px] justify-start items-start w-[38%] mr-[45px] sm:mr-[67px] lg:mr-[90px]">
          <div className="flex flex-col gap-[5px] sm:gap-[7px] lg:gap-[10px] justify-start items-start w-full">
            <h2 className="text-figma-2xl sm:text-[33px] lg:text-figma-3xl font-gilroy font-medium leading-[22px] sm:leading-[33px] lg:leading-[45px] text-left text-figma-white w-[92%]">
              Нужна консультация по вопросу подбора авто?
            </h2>
            <p className="text-[11px] sm:text-[13px] lg:text-[15px] font-inter font-normal leading-[15px] sm:leading-[17px] lg:leading-[20px] text-left text-figma-white">
              Наши специалисты всегда рады помочь<br />и ответить на все ваши вопросы
            </p>
          </div>
          <div className="flex flex-col gap-[7px] sm:gap-[10px] lg:gap-[14px] justify-start items-start w-full">
            <div className="flex flex-row justify-start items-center w-full">
              <div className="flex flex-col justify-start items-center bg-figma-primary rounded-figma-xs">
                <img 
                  src="/images/img_symbol.svg" 
                  alt="Check" 
                  className="w-[12px] sm:w-[18px] lg:w-[24px] h-[12px] sm:h-[18px] lg:h-[24px]"
                />
              </div>
              <span className="text-[11px] sm:text-[13px] lg:text-[15px] font-inter font-normal leading-[14px] sm:leading-[16px] lg:leading-[19px] text-left text-figma-white ml-[5px] sm:ml-[7px] lg:ml-[10px]">
                Автомобили проходят все проверки
              </span>
            </div>
            <div className="flex flex-col gap-[7px] sm:gap-[10px] lg:gap-[14px] w-full mr-[49px] sm:mr-[73px] lg:mr-[98px]">
              <div className="flex flex-row justify-center items-center">
                <div className="flex flex-col justify-start items-center bg-figma-primary rounded-figma-xs">
                  <img 
                    src="/images/img_symbol.svg" 
                    alt="Check" 
                    className="w-[12px] sm:w-[18px] lg:w-[24px] h-[12px] sm:h-[18px] lg:h-[24px]"
                  />
                </div>
                <span className="text-[11px] sm:text-[13px] lg:text-[15px] font-inter font-normal leading-[14px] sm:leading-[16px] lg:leading-[19px] text-left text-figma-white ml-[5px] sm:ml-[7px] lg:ml-[10px]">
                  Информируем вас на каждом этапе доставки
                </span>
              </div>
              <div className="flex flex-row gap-[5px] sm:gap-[7px] lg:gap-[10px] justify-center items-center">
                <div className="flex flex-col justify-start items-center bg-figma-primary rounded-figma-xs">
                  <img 
                    src="/images/img_symbol.svg" 
                    alt="Check" 
                    className="w-[12px] sm:w-[18px] lg:w-[24px] h-[12px] sm:h-[18px] lg:h-[24px]"
                  />
                </div>
                <span className="text-[11px] sm:text-[13px] lg:text-[15px] font-inter font-normal leading-[14px] sm:leading-[16px] lg:leading-[19px] text-left text-figma-white">
                  Предоставляем доступ к родным автозапчастям
                </span>
              </div>
            </div>
          </div>
          <Button
            variant="primary"
            rightImage={{
              src: "/images/img_telegramlogo.svg",
              width: 30,
              height: 30
            }}
            onClick={() => {}}
            className="text-[11px] sm:text-[13px] lg:text-[15px] font-inter font-normal text-center text-figma-white rounded-figma-4xl py-[7px] sm:py-[10px] lg:py-[14px] px-[12px] sm:px-[18px] lg:px-[24px] gap-[5px] sm:gap-[7px] lg:gap-[10px]"
          >
            Связаться с нами
          </Button>
        </div>
      </section>

      {/* Search Section */}
      <section className="w-full container-figma flex flex-row justify-center items-center bg-figma-primary rounded-figma-4xl bg-figma-car-type p-[25px] sm:p-[37px] lg:p-[50px]">
        <div className="w-full flex flex-col gap-[15px] sm:gap-[22px] lg:gap-[30px] justify-start items-center">
          <div className="w-full flex flex-row gap-[15px] sm:gap-[22px] lg:gap-[30px] justify-center items-center shadow-[2px_2px_20px_#0000003f] bg-figma-white rounded-figma-4xl p-[15px] sm:p-[22px] lg:p-[30px]">
            <img 
              src="/images/img_image_310x310.png" 
              alt="Search Car" 
              className="w-[155px] sm:w-[232px] lg:w-[310px] h-[155px] sm:h-[232px] lg:h-[310px] object-cover"
            />
            <div className="flex flex-col gap-[16px] sm:gap-[24px] lg:gap-[32px] justify-start items-start w-[54%]">
              <div className="flex flex-col gap-[9px] sm:gap-[13px] lg:gap-[18px] justify-start items-start w-full">
                <h2 className="text-figma-2xl sm:text-[33px] lg:text-figma-3xl font-gilroy font-medium leading-[22px] sm:leading-[33px] lg:leading-[45px] text-left text-figma-primary w-[86%]">
                  Ищите среди более 1279 проверенных автомобилей из Южной Кореи и Китая
                </h2>
                <p className="text-[11px] sm:text-[13px] lg:text-[15px] font-inter font-normal leading-[14px] sm:leading-[16px] lg:leading-[19px] text-left text-figma-primary">
                  Выберите подходящий вам автомобиль и мы с лёгкостью поможем вам его оформить.
                </p>
              </div>
              <Button
                variant="primary"
                leftImage={{
                  src: "/images/img_icon.svg",
                  width: 14,
                  height: 14
                }}
                onClick={() => {}}
                className="text-[11px] sm:text-[13px] lg:text-[15px] font-inter font-normal text-center text-figma-white rounded-figma-4xl py-[10px] sm:py-[15px] lg:py-[20px] px-[17px] sm:px-[25px] lg:px-[34px] pb-[10px] sm:pb-[15px] lg:pb-[20px] pl-[29px] sm:pl-[43px] lg:pl-[58px] gap-[5px] sm:gap-[7px] lg:gap-[10px]"
              >
                Поиск
              </Button>
            </div>
          </div>
          <div className="flex flex-col gap-[12px] sm:gap-[18px] lg:gap-[24px] justify-start items-start w-full">
            <p className="text-[11px] sm:text-[13px] lg:text-[15px] font-inter font-normal leading-[14px] sm:leading-[16px] lg:leading-[19px] text-left text-figma-white">
              Или начните поиск по категориям:
            </p>
            <div className="flex flex-row gap-[10px] sm:gap-[15px] lg:gap-[20px] justify-start items-center w-full">
              {['Дизель', 'Бензин', 'Гибрид', 'Семейный', '4WD', 'Carplay', 'Новые авто']?.map((category, index) => (
                <button key={index} onClick={() => {}} className="text-[11px] sm:text-[13px] lg:text-[15px] font-inter font-normal leading-[14px] sm:leading-[16px] lg:leading-[19px] text-center text-figma-white border-0 border-figma-white33 rounded-figma-4xl py-[10px] sm:py-[15px] lg:py-[20px] px-[17px] sm:px-[25px] lg:px-[34px] pb-[10px] sm:pb-[15px] lg:pb-[20px] pl-[17px] sm:pl-[25px] lg:pl-[34px] flex-1">
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why Us Section */}
      <section className="w-full container-figma flex flex-col gap-[17px] sm:gap-[25px] lg:gap-[34px] justify-start items-center">
        <h2 className="text-figma-2xl sm:text-[33px] lg:text-figma-3xl font-gilroy font-medium leading-[26px] sm:leading-[39px] lg:leading-[53px] text-center text-figma-secondary">
          Почему мы?
        </h2>
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[10px] sm:gap-[15px] lg:gap-[20px]">
          {whyUsFeatures?.map((feature, index) => (
            <div key={index} className="flex flex-col gap-[12px] sm:gap-[18px] lg:gap-[24px] justify-start items-start w-full max-w-[360px] mx-auto border border-figma-medium rounded-figma-4xl bg-figma-white p-[25px] sm:p-[37px] lg:p-[50px] px-[20px] sm:px-[30px] lg:px-[40px]">
              <div className="flex flex-col justify-start items-center bg-figma-primary rounded-figma-xs sm:rounded-figma-sm lg:rounded-figma-md p-[10px] sm:p-[15px] lg:p-[20px]">
                <img 
                  src={feature?.icon} 
                  alt="Feature" 
                  className="w-[23px] sm:w-[34px] lg:w-[46px] h-[25px] sm:h-[37px] lg:h-[50px] object-contain"
                />
              </div>
              <div className="flex flex-col gap-[5px] sm:gap-[7px] lg:gap-[10px] justify-start items-start w-full">
                <h3 className="text-[15px] sm:text-[17px] lg:text-[20px] font-inter-tight font-medium leading-[15px] sm:leading-[18px] lg:leading-[21px] text-left text-figma-primary w-[88%]">
                  {feature?.title}
                </h3>
                <p className="text-[11px] sm:text-[13px] lg:text-[15px] font-inter font-normal leading-[15px] sm:leading-[17px] lg:leading-[20px] text-left text-figma-primary w-full">
                  {feature?.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="w-full bg-figma-blue bg-figma-testimonials py-[59px] sm:py-[88px] lg:py-[118px]">
        <div className="w-full container-figma flex flex-col gap-[21px] sm:gap-[31px] lg:gap-[42px] justify-start items-center px-4 sm:px-6 lg:px-8 mb-[4px] sm:mb-[6px] lg:mb-[8px]">
          <div className="w-full flex flex-row justify-between items-center">
            <h2 className="text-figma-2xl sm:text-[33px] lg:text-figma-3xl font-gilroy font-medium leading-[26px] sm:leading-[39px] lg:leading-[53px] text-left text-figma-secondary">
              Отзывы от наших клиентов
            </h2>
            <p className="text-[11px] sm:text-[13px] lg:text-[15px] font-inter font-normal leading-[14px] sm:leading-[16px] lg:leading-[19px] text-left text-figma-white">
              Уже более 212 клиентов получили свои авто
            </p>
          </div>
          <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[15px] sm:gap-[22px] lg:gap-[30px]">
            {testimonials?.map((testimonial) => (
              <div key={testimonial?.id} className="flex flex-col gap-[17px] sm:gap-[25px] lg:gap-[34px] justify-start items-center w-full max-w-[480px] mx-auto border border-figma-gray rounded-figma-4xl bg-figma-white p-[25px] sm:p-[37px] lg:p-[50px]">
                <div className="flex flex-row justify-between items-center w-full">
                  <h3 className="text-[15px] sm:text-[17px] lg:text-[20px] font-inter-tight font-medium leading-[18px] sm:leading-[21px] lg:leading-[25px] text-left text-figma-secondary">
                    {testimonial?.title}
                  </h3>
                  <img 
                    src="/images/img_icon_black_900.svg" 
                    alt="Quote" 
                    className="w-[18px] sm:w-[27px] lg:w-[36px] h-[13px] sm:h-[19px] lg:h-[26px]"
                  />
                </div>
                <p className="text-[11px] sm:text-[13px] lg:text-[15px] font-inter font-normal leading-[15px] sm:leading-[17px] lg:leading-[20px] text-left text-figma-secondary w-full">
                  {testimonial?.text}
                </p>
                <div className="flex flex-row justify-start items-center w-full">
                  <div className="flex flex-row justify-center items-center flex-1">
                    <img 
                      src={testimonial?.avatar} 
                      alt="Avatar" 
                      className="w-[30px] sm:w-[45px] lg:w-[60px] h-[30px] sm:h-[45px] lg:h-[60px] object-cover rounded-figma-4xl sm:rounded-figma-6xl lg:rounded-figma-8xl"
                    />
                    <span className="text-[11px] sm:text-[13px] lg:text-[15px] font-inter font-normal leading-[15px] sm:leading-[17px] lg:leading-[20px] text-left text-figma-secondary ml-[7px] sm:ml-[10px] lg:ml-[14px]">
                      {testimonial?.author}
                    </span>
                  </div>
                  <p className="text-[11px] sm:text-[13px] lg:text-[15px] font-inter font-normal leading-[15px] sm:leading-[17px] lg:leading-[20px] text-right text-figma-secondary w-[40%]">
                    {testimonial?.car}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="w-full container-figma flex flex-col gap-[44px] sm:gap-[66px] lg:gap-[88px] justify-start items-center">
        <h2 className="text-figma-2xl sm:text-[33px] lg:text-figma-3xl font-gilroy font-medium leading-[26px] sm:leading-[39px] lg:leading-[53px] text-left text-figma-secondary">
          Наша команда
        </h2>
        <div className="w-full max-w-[1500px] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[50px] sm:gap-[75px] lg:gap-[100px]">
          {teamMembers?.map((member, index) => (
            <div key={index} className="flex flex-col gap-[16px] sm:gap-[24px] lg:gap-[32px] justify-start items-center w-full max-w-[300px] mx-auto">
              <img 
                src={member?.image} 
                alt={member?.name}
                className="w-[150px] sm:w-[225px] lg:w-[300px] h-[150px] sm:h-[225px] lg:h-[300px] object-cover rounded-figma-4xl sm:rounded-figma-6xl lg:rounded-figma-8xl"
              />
              <div className="flex flex-col justify-start items-center mx-[29px] sm:mx-[43px] lg:mx-[58px] w-full">
                <h3 className="text-[15px] sm:text-[17px] lg:text-[20px] font-inter-tight font-medium leading-[18px] sm:leading-[21px] lg:leading-[25px] text-left text-figma-secondary">
                  {member?.name}
                </h3>
                <p className="text-[11px] sm:text-[13px] lg:text-[15px] font-inter font-normal leading-[14px] sm:leading-[16px] lg:leading-[19px] text-left text-figma-secondary">
                  {member?.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section className="w-full bg-figma-contact py-[62px] sm:py-[93px] lg:py-[124px] px-[28px] sm:px-[42px] lg:px-[56px] pl-[119px] sm:pl-[178px] lg:pl-[238px]">
        <div className="flex flex-col gap-[10px] sm:gap-[15px] lg:gap-[20px] justify-start items-center w-[44%] mt-[11px] sm:mt-[16px] lg:mt-[22px]">
          <div className="flex flex-col justify-start items-start w-full">
            <h2 className="text-figma-2xl sm:text-[33px] lg:text-figma-3xl font-gilroy font-medium leading-[26px] sm:leading-[39px] lg:leading-[53px] text-left text-figma-secondary">
              Остались вопросы?
            </h2>
            <p className="text-[11px] sm:text-[13px] lg:text-[15px] font-inter font-normal leading-[14px] sm:leading-[16px] lg:leading-[19px] text-left text-figma-secondary">
              Напишите нам, и мы вам обязательно поможем
            </p>
          </div>
          <Button
            variant="primary"
            rightImage={{
              src: "/images/img_telegramlogo.svg",
              width: 30,
              height: 30
            }}
            onClick={() => {}}
            className="text-[11px] sm:text-[13px] lg:text-[15px] font-inter font-normal text-center text-figma-white rounded-figma-4xl py-[7px] sm:py-[10px] lg:py-[14px] px-[32px] sm:px-[48px] lg:px-[64px] pb-[7px] sm:pb-[10px] lg:pb-[14px] pl-[17px] sm:pl-[25px] lg:pl-[34px] gap-[5px] sm:gap-[7px] lg:gap-[10px] w-full"
          />
          <div className="flex flex-col gap-[4px] sm:gap-[6px] lg:gap-[8px] justify-start items-start w-full">
            <p className="text-[11px] sm:text-[13px] lg:text-[15px] font-inter font-normal leading-[14px] sm:leading-[16px] lg:leading-[19px] text-left text-figma-secondary">
              Всегда рады видеть вас у нас в офисе:
            </p>
            <h3 className="text-[15px] sm:text-[17px] lg:text-[20px] font-inter-tight font-medium leading-[18px] sm:leading-[21px] lg:leading-[25px] text-left text-figma-secondary">
              ул. Орджоникидзе, д.34, офис 11
            </h3>
          </div>
        </div>
      </section>

      {/* Footer Section */}
      <section className="w-full bg-figma-footer py-[50px] sm:py-[75px] lg:py-[100px]">
        <div className="w-full container-figma flex flex-row justify-center items-center px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-[8px] sm:gap-[12px] lg:gap-[16px] justify-start items-start flex-1">
            <img 
              src="/images/img_logo_white_a700.svg" 
              alt="MGK Logo" 
              className="w-[87px] sm:w-[130px] lg:w-[174px] h-[15px] sm:h-[22px] lg:h-[30px]"
            />
            <h2 className="text-figma-2xl sm:text-[33px] lg:text-figma-3xl font-gilroy font-medium leading-[22px] sm:leading-[33px] lg:leading-[45px] text-left text-figma-white">
              Автомобили под заказ<br />из Южной Кореи и Китая
            </h2>
          </div>
          <Button
            variant="primary"
            rightImage={{
              src: "/images/img_telegramlogo.svg",
              width: 30,
              height: 30
            }}
            onClick={() => {}}
            className="text-[11px] sm:text-[13px] lg:text-[15px] font-inter font-normal text-center text-figma-white rounded-figma-4xl py-[7px] sm:py-[10px] lg:py-[14px] px-[27px] sm:px-[40px] lg:px-[54px] pb-[7px] sm:pb-[10px] lg:pb-[14px] pl-[12px] sm:pl-[18px] lg:pl-[24px] gap-[5px] sm:gap-[7px] lg:gap-[10px]"
          >
            Получить персональную скидку
          </Button>
        </div>
        <div className="w-full flex flex-row justify-center items-center bg-figma-primary p-[12px] sm:p-[18px] lg:p-[24px]">
          <div className="w-[80%] flex flex-row justify-between items-center">
            <p className="text-[11px] sm:text-[13px] lg:text-[15px] font-inter font-normal leading-[14px] sm:leading-[16px] lg:leading-[19px] text-left text-figma-white">
              © 2025 МГК Group
            </p>
            <p className="text-[11px] sm:text-[13px] lg:text-[15px] font-inter font-normal leading-[14px] sm:leading-[16px] lg:leading-[19px] text-left text-figma-white">
              Условия пользования
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;