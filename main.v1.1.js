  $(document).ready(function () {
    let cropper;
    const $imageChoose = $("#image-choose");
    const $imgChoosen = $("#img-choosen");
    const $cropperImage = $("#cropperImage");
    const $cropperModal = $("#cropperModal");
    const $saveCroppedImage = $("#saveCroppedImage");
    const $closeModal = $(".close");
    function resetInput() {
      $imageChoose.val("");
      if (cropper) {
        cropper.destroy();
        cropper = null;
      }
    }
    $imageChoose.on("change", function () {
      const files = this.files;
      if (files.length > 0) {
        const file = files[0];
        const reader = new FileReader();
        reader.onload = function (event) {
          $cropperImage.attr("src", event.target.result);
          $cropperModal.show();
          if (cropper) {
            cropper.destroy();
          }
          cropper = new Cropper($cropperImage[0], {
            aspectRatio: 1,
            viewMode: 1,
          });
        };
        reader.readAsDataURL(file);
      }
    });
    $saveCroppedImage.on("click", function () {
      if (cropper) {
        const canvas = cropper.getCroppedCanvas();
        const base64encodedImage = canvas.toDataURL("image/png");
        $imgChoosen.attr("src", base64encodedImage);
        $cropperModal.hide();
        resetInput();
      }
    });
    $closeModal.on("click", function () {
      $cropperModal.hide();
      resetInput();
    });
    $(window).on("click", function (event) {
      if (event.target == $cropperModal[0]) {
        $cropperModal.hide();
        resetInput();
      }
    });
    $("#name").on("input", function () {
      $(".name-content").text($(this).val());
    });
    $("#title").on("input", function () {
      $(".title-content").text($(this).val());
    });
    $("#message").on("input", function () {
      $(".message-content").text($(this).val());
    });
    $("#submit").click(function () {
      $(".loader-wrapper").show();
      var node = document.getElementById("frame-wrapper");
      const scaleObject = window.innerWidth < 992 ? 3 : 5;
      var options = {
        width: node.offsetWidth * scaleObject,
        height: node.offsetHeight * scaleObject,
        style: {
          transform: "scale(" + scaleObject + ")",
          transformOrigin: "top left",
        },
        quality: 1,
      };
      domtoimage
        .toPng(node, options)
        .then(function (dataUrl) {
          domtoimage.toPng(node, options).then(function (data1) {
            var link = document.createElement("a");
            link.download = "thongdiep.png";
            link.href = data1;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            $(".loader-wrapper").hide();
          });
        })
        .catch(function (error) {
          $(".loader-wrapper").hide();
        });
    });
  });

$(document).ready(function () {
  function isFacebookBrowser() {
    let userAgent = navigator.userAgent || navigator.vendor;
    return userAgent.includes("FBAN") || userAgent.includes("FBAV");
  }

  $("#submit").click(function () {
    var node = document.getElementById("frame-wrapper");
    const scaleObject = window.innerWidth < 992 ? 3 : 5;
    var options = {
      width: node.offsetWidth * scaleObject,
      height: node.offsetHeight * scaleObject,
      style: {
        transform: "scale(" + scaleObject + ")",
        transformOrigin: "top left",
      },
      quality: 1,
    };

    domtoimage.toPng(node, options).then(function (dataUrl) {
      if (isFacebookBrowser()) {
        alert("Vui lòng mở trang này trong trình duyệt ngoài để tải ảnh.");
        // Tạo một nút hướng dẫn mở trình duyệt ngoài
        $("body").append(`
          <div id="openBrowserPrompt" style="position:fixed;top:0;left:0;width:100%;height:100%;background:white;display:flex;align-items:center;justify-content:center;z-index:9999;text-align:center;">
            <div>
              <p><strong>Facebook đang chặn tải ảnh.</strong></p>
              <p>Vui lòng mở trang này trong trình duyệt ngoài:</p>
              <p><strong>1. Nhấn vào biểu tượng ⋮ hoặc ⬆️ ở góc trên</strong></p>
              <p><strong>2. Chọn "Mở bằng trình duyệt bên ngoài" (Chrome/Safari)</strong></p>
              <button id="closePrompt" style="margin-top:10px;padding:10px;background:red;color:white;border:none;">Đóng</button>
            </div>
          </div>
        `);
        $("#closePrompt").click(function () {
          $("#openBrowserPrompt").remove();
        });
        return;
      }

      // Nếu không phải trình duyệt Facebook, tải ảnh bình thường
      var link = document.createElement("a");
      link.download = "loinhan.png";
      link.href = dataUrl;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }).catch(function (error) {
      alert("Có lỗi xảy ra khi tạo ảnh.");
    });
  });
});
