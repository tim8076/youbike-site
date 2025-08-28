'use client'
import Image from 'next/image'
import IconArrowDown from '../images/icon/arrow-down-black.svg'
import IconArrowDownGray from '../images/icon/arrow-down-gray.svg';
import IconSearch from '../images/icon/search_24px.svg';
import ImageBike from '../images/bike.svg';
import { useState } from 'react';
import { bikeData } from '@/data/bikeData';

export default function InfoPanel({ data }) {
  const dataWithCity = data.map(spot => ({ ...spot, city: '台北市'}));
  const bikeStations = [...dataWithCity, ...bikeData];
  const cities = [...new Set(bikeStations.map(item => item.city))];
  const citiesAndSarea = bikeStations.reduce((sum, station) => {
    if (!sum[station.city]) {
      sum[station.city] = [station.sarea]
    } else {
      if (!sum[station.city].includes(station.sarea)) {
        sum[station.city].push(station.sarea)
      }
    }
    return sum;
  }, {})

  const [isSelectOpen, setIsSelectOpen] = useState(false);
  const [selectedArea, setSelectedArea] = useState('台北市');
  const [isSearchInputOpen, setIsSearchInputOpen] = useState(false);
  const [searchArea, setSearchArea] = useState('');
  const searchCities = cities.filter(city => city.includes(searchArea));
  
  const displayArea = citiesAndSarea[selectedArea] || [];
  const [areaList, setAreaList] = useState(citiesAndSarea['台北市']);
  
  const [isToggleAll, setIsToggleAll] = useState(true);
  const toggleAll = (e) => {
    setIsToggleAll(!isToggleAll);
    setAreaList(isToggleAll ? [] : citiesAndSarea[selectedArea]);
  }

  const bikeList = bikeStations.filter(station => {
    if (areaList.length) {
      return areaList.includes(station.sarea) 
    }
    return false;
  })

  return (
    <>
      <div className="flex flex-col md:flex-row md:items-center mb-4 md:mb-6">
        <div className='relative mb-2 md:mb-0 md:order-last'>
          <div className="relative flex items-center">
            <input className="bg-gray-100 w-full md:w-[277px] py-[10px] px-4 md:text-lg rounded-lg"
              type='search'
              placeholder='搜尋站點'
              value={searchArea}
              onChange={(e) => {
                setSelectedArea('')
                setSearchArea(e.target.value);
                setIsSearchInputOpen(true)
              }}
            />
            <Image src={IconSearch}
              className='absolute end-4 top-[10px] md:end-6 w-[18px] h-[18px] md:top-[16px]'
              alt="iconSearch"
            />
          </div>
          { (isSearchInputOpen && searchArea) && (
            <ul className="absolute start-0 top-14 end-0 h-[232px] p-4 bg-gray-100 rounded-lg
              overflow-y-scroll">
              { searchCities.map(city => (
                <li className='text-lg mb-4 cursor-pointer hover:text-primary transition'
                  key={city}
                  onClick={() => {
                    setSearchArea(city);
                    setSelectedArea(city);
                    setAreaList(citiesAndSarea[city]);
                    setIsSearchInputOpen(false)
                  }}>
                  {city}
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className='relative md:mr-4'>
          <div className="bg-gray-100 w-full md:w-[175px] py-[10px] px-4 md:text-lg cursor-pointer rounded-lg">
            { !selectedArea && (
              <div className='text-gray-300 flex items-center justify-between'
                onClick={() => setIsSelectOpen(true)}>
                <span>選擇縣市</span>
                <Image src={IconArrowDownGray}
                  alt="arrow-down-black-gray" />
              </div>
            )}
            { selectedArea && (
              <div className='text-gray-300 flex items-center justify-between'
                onClick={() => setIsSelectOpen(true)}>
                <span>{ selectedArea }</span>
                <Image src={IconArrowDown}
                  alt="arrow-down-black" />
              </div>
            )}
          </div>
          { isSelectOpen && (
            <ul className="absolute start-0 top-14 end-0 h-[232px] p-4 bg-gray-100 rounded-lg
              overflow-y-scroll">
              { cities.map(city => (
                <li className='text-lg mb-4 cursor-pointer hover:text-primary transition'
                  key={city}
                  onClick={() => {
                    setSearchArea('');
                    setSelectedArea(city);
                    setAreaList(citiesAndSarea[city]);
                    setIsSelectOpen(false);
                  }}>
                  {city}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
      <div className="flex justify-between items-center mb-6 md:mb-10">
        <div className="w-full md:1/2 lg:w-2/5">
          { selectedArea  && (
            <div className='mb-4 md:mb-6'>
              <input id="toggleAll"
                type="checkbox"
                onChange={toggleAll}
                checked={isToggleAll}
                value='全選' />
              <label htmlFor="toggleAll"
                className='ms-1 md:text-lg'>
                全部勾選
              </label>
            </div>
          )}
          <div className="flex flex-wrap gap-y-4">
            { displayArea.map(area => (
              <div className="w-1/3 md:w-1/4"
                key={area}>
                <input id={area}
                  type="checkbox"
                  name="area"
                  onChange={(e) => {
                    if (areaList.includes(area)) {
                      setAreaList(areaList.filter(item => item !== area));
                    } else {
                      setAreaList([...areaList, area])
                    }
                  }}
                  checked={areaList.includes(area)}
                  value={area} />
                <label htmlFor={area} className='ms-1 md:text-lg'>
                  {area}
                </label>
              </div>
            ))}
          </div>
        </div>
        <div className="hidden md:block md:1/2 lg:w-2/5 md:pr-18">
          <Image src={ImageBike} alt="imageBike"/>
        </div>
      </div>
      <div className="overflow-x-auto rounded-lg border border-gray-300">
        <table className="min-w-[600px] w-full rounded-lg">
          <thead className="bg-primary text-light">
            <tr>
              <th className="px-4 py-5 text-left md:pl-10">縣市</th>
              <th className="px-4 py-5 text-left">區域</th>
              <th className="px-4 py-5 text-left">站點名稱</th>
              <th className="px-4 py-5 text-left">可還空位</th>
              <th className="px-4 py-5 text-left md:pr-10">可借車輛</th>
            </tr>
          </thead>
          <tbody>
            { bikeList.map((station, index) => (
              <tr className={index % 2 === 0 && 'bg-gray-100'}
                key={index}>
                <td className="px-4 py-6 md:pl-10">{station.city}</td>
                <td className="px-4 py-6">{station.sarea}</td>
                <td className="px-4 py-6">{station.sna}</td>
                <td className="px-4 py-6 fw-bold text-primary text-lg">
                  {station.available_return_bikes}
                </td>
                <td className="px-4 py-6 md:pr-10 fw-bold text-primary text-lg">
                  {station.available_rent_bikes}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}
