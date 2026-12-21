using exportengineering.Models;
using Microsoft.AspNetCore.Mvc;
using System.Diagnostics;

namespace exportengineering.Controllers
{
    public class HomeController : Controller
    {
        private readonly ILogger<HomeController> _logger;

        public HomeController(ILogger<HomeController> logger)
        {
            _logger = logger;
        }

        [Route("")]
        public IActionResult Index() => View();

        [Route("services")]
        public IActionResult Services() => View();

        [Route("about")]
        public IActionResult About() => View();

        [Route("about/chairman")]
        public IActionResult Chairman() => View();

        [Route("about/team")]
        public IActionResult Team() => View();

        [Route("portfolio")]
        public IActionResult Portfolio() => View();

        [Route("contact")]
        public IActionResult Contact() => View();

        [ResponseCache(Duration = 0, Location = ResponseCacheLocation.None, NoStore = true)]
        public IActionResult Error()
        {
            return View(new ErrorViewModel { RequestId = Activity.Current?.Id ?? HttpContext.TraceIdentifier });
        }
    }
}
