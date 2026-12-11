using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using CrudOperation.Api.Models;

namespace CrudOperation.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class PeopleController : ControllerBase
{
    private readonly AppDbContext _context;
    public PeopleController(AppDbContext context)
    {
        _context = context;
    }

    [HttpPost]
    public async Task<IActionResult> CreatePerson(Person person)
    {
        _context.People.Add(person);
        await _context.SaveChangesAsync();
        return CreatedAtRoute("GetPersonById", new { id = person.Id }, person);
    }

    [HttpGet]
    public async Task<IActionResult> GetPeople()
    {
        var people = await _context.People.ToListAsync();
        return Ok(people);
    }

    [HttpGet("{id}", Name = "GetPersonById")]
    public async Task<IActionResult> GetPersonById(int id)
    {
        var person = await _context.People.FindAsync(id);

        if (person == null)
        {
            return NotFound($"Person with ID {id} not found.");
        }

        return Ok(person);
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> UpdatePerson(int id, [FromBody] Person person)
    {
        if (id != person.Id)
        {
            return BadRequest("Person does not exist.");
        }

        var personExists = await _context.People.AnyAsync(p => p.Id == id);
        if (!personExists)
        {
            return NotFound($"Person with ID {id} not found.");
        }

        _context.People.Update(person);
        await _context.SaveChangesAsync();
        return NoContent();
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> DeletePerson(int id)
    {
        var person = await _context.People.FindAsync(id);
        if (person is null)
        {
            return NotFound($"Person with ID {id} not found.");
        }

        _context.People.Remove(person);
        await _context.SaveChangesAsync();
        return NoContent();
    }
}
