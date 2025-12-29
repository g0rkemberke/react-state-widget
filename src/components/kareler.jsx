import { useState } from 'react'; /* ADIM 0 */

// Bu değişkeni YALNIZCA bir state'in ilk değeri olarak kullanın!
const KareIdListesi = ['sqA', 'sqB', 'sqC', 'sqD'];

export default function Kareler() {
  // ADIM 1: State'leri burada tanımlayabilirsiniz.
  const [kareler] = useState(KareIdListesi);
  const [aktifKare, setAktifKare] = useState(null);
  const classAdiAl = (id) => {
    // ADIM 2: Bu bir click handler değil, JSX içinde kullanılan bir yardımcı(helper) fonksiyondur.(aşağıda kullanımına bakabilirsin)
    // Eğer argüman olarak verilen id state'de tutulan id ile eşleşirse, class adı 'active' olan bir string döndürmeli
    // diğer durumlar için boş string dönecek.
    return aktifKare === id ? 'active' : '';
  };

  const aktifEt = (id) => {
    // ADIM 3: Bu click handler, tıklandığında aktif kareyi tutan state'i setter'ı ile güncellemeli.
    // eğer tıklanan önceden aktifse, aktifliğini kaldırmalıyız. (aktif kareyi tutan state'i sıfırlayabiliriz)
    setAktifKare(aktifKare === id ? null : id);
  };

  return (
    <div className="widget-squares container">
      <style>{`
        .squares {
          display: flex;
          gap: 10px;
          margin: 50px 0;
        }
        .square {
          width: 40px;
          height: 40px;
          background-color: blue;
          border: 2px solid #333;
          cursor: pointer;
          transition: background-color 0.3s;
        }
        .square.active {
          background-color: green;
        }
        .square:hover {
          opacity: 0.8;
        }
      `}</style>
      <h2>Kareler</h2>
      <div className="squares">
        {kareler.map((id) => (
          <div
            id={id}
            key={id}
            data-testid={id}
            className={`square ${classAdiAl(id)}`}
            onClick={() => aktifEt(id)}
          ></div>
        ))}
      </div>
    </div>
  );
}
